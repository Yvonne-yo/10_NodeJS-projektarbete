import type { RequestHandler } from 'express';
import { isValidObjectId } from 'mongoose';
import { ROOM_TYPES, type RoomCategory } from '../config/rooms.js';
import { cached, invalidateCache } from '../config/redis.js';
import { Room } from '../models/roomModel.js';
import { Booking } from '../models/bookingModel.js';

// --- Redis Cache Configuration for Rooms ---
// Rooms are read frequently by all users but updated rarely by admins, making them ideal for caching.
// - Read operations (GET /rooms, GET /rooms/:id) use Cache-Aside: check Redis first, fallback to MongoDB on miss 
//   and store for ROOMS_CACHE_TTL = 60s.
// - Write operations (POST, PUT, DELETE) invalidate affected cache keys so stale data is never served.

// Redis cache key and time-to-live (in seconds) for room queries
const ROOMS_ALL_CACHE_KEY = 'rooms:all';
const ROOMS_CACHE_TTL = 60;

// Helper function to build consistent Redis cache keys for individual rooms
// Express 5 types req.params values as string | string[], so here id is normalized with String(id)
function getRoomCacheKey(id: string | string[]): string {
    return `rooms:${String(id)}`;
}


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
    const rooms = await cached(ROOMS_ALL_CACHE_KEY, ROOMS_CACHE_TTL, () => 
        // .lean() returns plain JS objects instead of heavy Mongoose documents (ideal for Redis JSON cache)
        // .exec() executes the query and returns a true Promise for clean TypeScript inference
        Room.find().sort({ name: 1}).lean().exec()
    );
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

    const room = await cached(getRoomCacheKey(id), ROOMS_CACHE_TTL, () =>
        Room.findById(id).lean().exec()
    );
        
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

    // Clear cached room list so the newly created room appears immediately on next GET /rooms
    await invalidateCache(ROOMS_ALL_CACHE_KEY);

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

    // Clear both the full room list cache and this specific room's cache
    await invalidateCache(ROOMS_ALL_CACHE_KEY, getRoomCacheKey(id));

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

    // Clear both the full room list cache and this specific room's cache
    await invalidateCache(ROOMS_ALL_CACHE_KEY, getRoomCacheKey(id));

    res.status(200).json({ message: 'Room and associated bookings deleted successfully' });
}
