import { Router } from 'express';
import {
    createBooking,
    getAllBookings,
    updateBooking,
    deleteBooking,
} from '../controllers/bookingController.js';
import { requireAuth, authorize } from '../middlewares/authMiddleware.js';

const router = Router();

// Mounted at /bookings in app.ts
// Authenticated users with 'bookings:manageOwn' (User and Admin) can access booking routes.
// Ownership vs Admin access ('bookings:manageAll') is checked inside bookingController.ts.
router.post('/', requireAuth, authorize('bookings:manageOwn'), createBooking);
router.get('/', requireAuth, authorize('bookings:manageOwn'), getAllBookings);
router.put('/:id', requireAuth, authorize('bookings:manageOwn'), updateBooking);
router.delete('/:id', requireAuth, authorize('bookings:manageOwn'), deleteBooking);

export default router;