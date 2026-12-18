import { Router } from 'express';
import { getAllUsers, updateUserRole, deleteUser } from '../controllers/userController.js';
import { requireAuth, authorize } from '../middlewares/authMiddleware.js';

const router = Router();

// Mounted at /users in app.ts
// All user management routes require a valid JWT and the 'users:manage' permission
router.get('/', requireAuth, authorize('users:manage'), getAllUsers);
router.patch('/:id/role', requireAuth, authorize('users:manage'), updateUserRole);
router.delete('/:id', requireAuth, authorize('users:manage'), deleteUser);

export default router;