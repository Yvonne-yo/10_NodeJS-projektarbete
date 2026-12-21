import type { RequestHandler } from 'express';
import { isValidObjectId } from 'mongoose';
import { Booking } from '../models/bookingModel.js';
import { Room } from '../models/roomModel.js';
import { User } from '../models/userModel.js';
import { permissions, type Role } from '../config/roles.js';
import { getIO } from '../config/socket.js';

// Helper function to validate booking input data for both create and update operations
function validateBookingInput(body: unknown): string[] {
    // Destructure incoming data. Using '?? {}' ensures the app doesn't throw a TypeError if req.body is missing.
    // Without JSON body, req.body is undefined in Express 5
    const { roomId, startTime, endTime } = (body as Record<string, unknown>) ?? {};
    const errors: string[] = [];

    if (typeof roomId !== 'string' || !isValidObjectId(roomId)) {
        errors.push('Valid roomId is required');
    }

    if (typeof startTime !== 'string' || startTime.trim() === '') {
        errors.push('startTime must be a valid ISO date string');
    }

    if (typeof endTime !== 'string' || endTime.trim() === '') {
        errors.push('endTime must be a valid ISO date string');
    }

    // Stop early if date strings are missing before trying to parse them into Date objects
    if (errors.length > 0) {
        return errors;
    }

    // 'new' creates an actual Date object from the text string
    const start = new Date(startTime as string);
    const end = new Date(endTime as string);

    // isNaN(date.getTime()) returns true if the date string could not be parsed into a real date
    if (isNaN(start.getTime())) {
        errors.push('startTime must be a valid date');
    }

    if (isNaN(end.getTime())) {
        errors.push('endTime must be a valid date');
    }

    if (errors.length > 0) {
        return errors;
    }

    if (end <= start) {
        errors.push('endTime must be after startTime');
    }

    if (start < new Date()) {
        errors.push('startTime cannot be in the past');
    }

    return errors;
}

// Helper function to check if the logged-in user's role has the 'bookings:manageAll' permission
function canManageAllBookings(role: Role): boolean {
    const allowedPermissions = permissions[role] ?? [];
    return allowedPermissions.includes('bookings:manageAll');
}

//-----
// POST /bookings - Create a new booking (User or Admin)
export const createBooking: RequestHandler = async (req, res) => {
    const errors = validateBookingInput(req.body);
    if (errors.length > 0) {
        res.status(400).json({ error: errors.join('. ') });
        return;
    }

    const { roomId, startTime, endTime } = req.body;

    const room = await Room.findById(roomId);
    if (!room) {
        res.status(404).json({ error: 'Room not found' });
        return;
    }

    const start = new Date(startTime);
    const end = new Date(endTime);

    // Double-booking check: two time slots overlap if existing.startTime < newEnd AND existing.endTime > newStart
    const existingBooking = await Booking.findOne({
        roomId,
        startTime: { $lt: end },
        endTime: { $gt: start },
    });

    if (existingBooking) {
        res.status(409).json({ error: 'Room is already booked during this time' });
        return;
    }

    // It is safe to trust req.user!.id because requireAuth already verified the signed JWT,
    // and the user ID inside the token came directly from MongoDB when the user logged in.
    const booking = await Booking.create({
        roomId,
        userId: req.user!.id,
        startTime: start,
        endTime: end,
    });

    // Notification socket.io
    // "HTTP in, WebSocket out": broadcast the new booking to all connected Socket.IO clients
    // req.user!.username comes straight from the verified JWT payload, so no extra User DB query is needed here.
    getIO().emit('bookingCreated', {
        bookingId: booking._id.toString(),
        roomName: room.name,
        bookedBy: req.user!.username,
        startTime: start.toISOString(),
        endTime: end.toISOString(),
        message: `New booking created for ${room.name} by ${req.user!.username}`,
    });

    res.status(201).json(booking);
};

//-----
// GET /bookings - Retrieve own bookings (User) or all bookings (Admin)
export const getAllBookings: RequestHandler = async (req, res) => {
    // Roles with 'bookings:manageAll' see all bookings ({}), others only see their own ({ userId: req.user!.id })
    const filter = canManageAllBookings(req.user!.role) ? {} : { userId: req.user!.id };

    // Fetch matching bookings, replace IDs with selected fields from Room & User (.populate),
    // and sort chronologically by startTime (1 = ascending / earliest first, -1 = descending)
    const bookings = await Booking.find(filter)
        .populate('roomId', 'name capacity type')
        .populate('userId', 'username role')
        .sort({ startTime: 1 });

        res.status(200).json(bookings);
};

//-----
// PUT /bookings/:id - Update an existing booking by ID (creator or Admin only)
export const updateBooking: RequestHandler = async (req, res) => {
    const { id} = req.params;

    if (!isValidObjectId(id)) {
        res.status(400).json({ error: 'Invalid booking ID format' });
        return;
    }

    const booking = await Booking.findById(id);
    if (!booking) {
        res.status(404).json({ error: 'Booking not found' });
        return;
    }

    // Ownership & RBAC check: only the booking creator or a role with 'bookings:manageAll' can update it
    const isOwner = booking.userId.toString() === req.user!.id;

    if (!isOwner && !canManageAllBookings(req.user!.role)) {
        res.status(403).json({ error: 'Forbidden: you can only update your own bookings' });
        return;
    }


    const errors = validateBookingInput(req.body);
    if (errors.length > 0) {
        res.status(400).json({ error: errors.join('. ') });
        return;
    }

    const { roomId, startTime, endTime } = req.body;

    const room = await Room.findById(roomId);
    if (!room) {
        res.status(404).json({ error: 'Room not found' });
        return;
    }

    const start = new Date(startTime);
    const end = new Date(endTime);

    // Check for overlapping bookings, excluding the current booking itself (_id: { $ne: id })
    const existingBooking = await Booking.findOne({
        _id: { $ne: id },
        roomId,
        startTime: { $lt: end },
        endTime: { $gt: start },
    });

    if (existingBooking) {
        res.status(409).json({ error: 'Room is already booked during this time' });
        return;
    }

    // returnDocument: 'after' returns the updated document and runValidators enforces schema rules on update
    const updatedBooking = await Booking.findByIdAndUpdate(
        id,
        { roomId, startTime: start, endTime: end },
        { returnDocument: 'after', runValidators: true }
    );

    // Notification socket.io
    // Notify all connected clients about the updated booking
    // Looking up booking.userId in the DB instead of using req.user!.username because an Admin
    // might be updating another user's booking, and the notification wants to show the actual booking owner.
    if (updatedBooking) {
        const bookingOwner = await User.findById(updatedBooking.userId);
        const bookedBy = bookingOwner ? bookingOwner.username : 'Unknown user';

        getIO().emit('bookingUpdated', {
            bookingId: updatedBooking._id.toString(),
            roomName: room.name,
            bookedBy,
            startTime: start.toISOString(),
            endTime: end.toISOString(),
            message: `Booking updated for ${room.name} (owner: ${bookedBy})`,
        });
    }

    res.status(200).json(updatedBooking);
};

//-----
// DELETE /bookings/:id - Delete a booking by ID (creator or Admin only)
export const deleteBooking: RequestHandler = async (req, res) => {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
        res.status(400).json({ error: 'Invalid booking ID format' });
        return;
    }

    const booking = await Booking.findById(id);
    if (!booking) {
        res.status(404).json({ error: 'Booking not found' });
        return;
    }

    // Ownership & RBAC check: only the booking creator or a role with 'bookings:manageAll' can delete it
    const isOwner = booking.userId.toString() === req.user!.id;

    if (!isOwner && !canManageAllBookings(req.user!.role)) {
        res.status(403).json({ error: 'Forbidden: you can only delete your own bookings' });
        return;
    }

    // Notification socket.io
    // Look up room name and booking owner before deleting so the notification shows full details.
    // Looking up booking.userId in the DB instead of using req.user!.username because an Admin
    // might be deleting another user's booking, and the notification wants to show the actual booking owner.
    const room = await Room.findById(booking.roomId);
    const roomName = room ? room.name : 'Unknown room';

    const bookingOwner = await User.findById(booking.userId);
    const bookedBy = bookingOwner ? bookingOwner.username : 'Unknown user';

    await Booking.findByIdAndDelete(id);

    
    // Notify all connected clients with full details of the deleted booking
    getIO().emit('bookingDeleted', {
        bookingId: String(id),
        roomName,
        bookedBy,
        startTime: booking.startTime.toISOString(),
        endTime: booking.endTime.toISOString(),
        message: `Booking deleted for ${roomName} (owner: ${bookedBy})`,
    });

    res.status(200).json({ message: 'Booking deleted successfully' });
};

