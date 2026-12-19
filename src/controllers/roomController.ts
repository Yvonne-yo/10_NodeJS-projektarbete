import type { RequestHandler } from 'express';
import { isValidObjectId } from 'mongoose';
import { ROOM_TYPES, type RoomCategory } from '../config/rooms.js';
import { Room } from '../models/roomModel.js';
import { Booking } from '../models/bookingModel.js';

// Helper function to validate room input data for both create and update room operations
function validateRoomInput(body: unknown): string[] {
    // Destructure incoming data. Using '?? {}' ensures the app doesn't throw a TypeError if req.body is missing.
    // Without JSON body, req.body is undefined in Express 5
    const { name, capacity, type } = (body as Record<string, unknown>) ?? {};
    // Create an empty string array (strictly typed in TS) to gather all validation errors before sending a 400 response.
    const errors: string[] = [];

    if (typeof name !== 'string' || name.trim() === '') {
        errors.push('Name must be a non-empty string');
    }

    if (typeof capacity !== 'number' || !Number.isInteger(capacity) || capacity < 1) {
        errors.push('Capacity must be an integer greater than 0');
    }

    if (typeof type !== 'string' || !ROOM_TYPES.includes(type as RoomCategory)) {
        errors.push(`Type must be one of: ${ROOM_TYPES.join(', ')}`);
    }

    return errors;
}

//-----
// GET /rooms - Retrieve all coworking rooms sorted alphabetically by name
// 1 = ascending order and -1 = descending order
export const getAllRooms: RequestHandler = async (_req, res) => {
    const rooms = await Room.find().sort({ name: 1});
    res.status(200).json(rooms);
};

//-----
// GET /rooms/:id - Retrieve a single room by ID
export const getRoomById: RequestHandler = async (req, res) => {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
        res.status(400).json({ error: 'Invalid room ID format' });
        return;
    }

    const room = await Room.findById(id);
    if (!room) {
        res.status(404).json({ error: 'Room not found' });
        return;
    }

    res.status(200).json(room);
};

//-----
// POST /rooms - Create a new coworking room (Admin only)
export const createRoom: RequestHandler = async (req, res) => {
    const errors = validateRoomInput(req.body);
    if (errors.length > 0) {
        res.status(400).json({ error: errors.join('. ')});
        return;
    }

    const { name, capacity, type } = req.body;

    const room = await Room.create({
        name: name.trim(),
        capacity,
        type,
    });

    res.status(201).json(room);
};

//-----
// PUT /rooms/:id - Replace/update an existing room by ID (Admin only)
export const updateRoom: RequestHandler = async (req, res) => {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
        res.status(400).json({ error: 'Invalid room ID format' });
        return;
    }

    const errors = validateRoomInput(req.body);
    if (errors.length > 0) {
        res.status(400).json({ error: errors.join('. ')});
        return;
    }

    const { name, capacity, type } = req.body;

    // returnDocument: 'after' returns the updated document and runValidators enforces schema rules on update
    const updatedRoom = await Room.findByIdAndUpdate(
        id,
        { name: name.trim(), capacity, type },
        { returnDocument: 'after', runValidators: true }
    );

    if (!updatedRoom) {
        res.status(404).json({ error: 'Room not found' });
        return;
    }

    res.status(200).json(updatedRoom);
};

//-----
// DELETE /rooms/:id - Delete a room and clean up associated bookings (Admin only)
export const deleteRoom: RequestHandler = async (req, res) => {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
        res.status(400).json({ error: 'Invalid room ID format' });
        return;
    }

    const room = await Room.findById(id);
    if (!room) {
        res.status(404).json({ error: 'Room not found' });
        return;
    }

    // Delete associated bookings first so no orphaned bookings remain if an error occurs
    await Booking.deleteMany({ roomId: id });
    await Room.findByIdAndDelete(id);

    res.status(200).json({ message: 'Room and associated bookings deleted successfully' });
}
