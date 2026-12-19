import { Router } from 'express';
import { 
    getAllRooms,
    getRoomById,
    createRoom,
    updateRoom,
    deleteRoom,
} from '../controllers/roomController.js';
import { requireAuth, authorize } from '../middlewares/authMiddleware.js';

const router = Router();

// Mounted at /rooms in app.ts
// Authenticated users with 'rooms:read' (User and Admin) can view rooms
router.get('/', requireAuth, authorize('rooms:read'), getAllRooms);
router.get('/:id', requireAuth, authorize('rooms:read'), getRoomById);

// Only roles with 'rooms:manage' (Admin) can create, update or delete rooms
router.post('/', requireAuth, authorize('rooms:manage'), createRoom);
router.put('/:id', requireAuth, authorize('rooms:manage'), updateRoom);
router.delete('/:id', requireAuth, authorize('rooms:manage'), deleteRoom);

export default router;
