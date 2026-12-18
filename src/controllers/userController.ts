import type { RequestHandler } from "express";
import { isValidObjectId } from "mongoose";
import { ROLES, type Role } from '../config/roles.js';
import { User } from '../models/userModel.js';
import { Booking } from '../models/bookingModel.js';

//-----
// GET /users - List all registered users without password hashes (Admin only)
export const getAllUsers: RequestHandler = async (_req, res) => {
    const users = await User.find().select('-password');
    res.status(200).json(users);
};

//-----
// PATCH /users/:id/role - Update a user's role using valid roles defined in roles.ts (Admin only)
export const updateUserRole: RequestHandler = async (req, res) => {
    const { id } = req.params;
    const { role } = req.body;

    if (!isValidObjectId(id)) {
        res.status(400).json({ error: 'Invalid user ID format' });
        return;
    }

    // Validate dynamically against the imported ROLES array 
    if (typeof role !== 'string' || !ROLES.includes(role as Role)) {
        res.status(400).json({ error: `Role must be one of: ${ROLES.join(', ')}` });
        return;
    }

    const user = await User.findById(id);
    if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
    }

    // Protect the initial superadmin account from being demoted
    if (user.username === process.env.SUPERADMIN_USERNAME && role !== 'Admin') {
        res.status(403).json({ error: 'Cannot change role for the superadmin account' });
        return;
    }

    user.role = role as Role;
    await user.save();

    res.status(200).json({
        message: 'User role updated successfully',
        user: { id: user._id, username: user.username, role: user.role },
    });
};

//-----
// DELETE /users/:id - Delete a user account and clean up associated bookings (Admin only)
export const deleteUser: RequestHandler = async (req, res) => {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
        res.status(400).json({ error: 'Invalid user ID format' });
        return;
    }

    const user = await User.findById(id);
    if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
    }

    // Protect the initial superadmin account from being deleted
    if (user.username === process.env.SUPERADMIN_USERNAME) {
        res.status(403).json({ error: 'Cannot delete the superadmin account' });
        return;
    }

    // Delete associated bookings first so no orphaned bookings remain if an error occurs.
    // In Express 5, any rejected database promise is automatically forwarded to the global errorHandler (500),
    // leaving the user intact so the admin can safely retry the deletion.
    await Booking.deleteMany({ userId: id });
    await User.findByIdAndDelete(id);

    res.status(200).json({ message: 'User and associated bookings deleted successfully' });

}