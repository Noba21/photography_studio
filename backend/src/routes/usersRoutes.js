import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { authenticate, requireAdmin } from '../middleware/authMiddleware.js';
import * as usersController from '../controllers/usersController.js';

const router = Router();

router.get('/', authenticate, requireAdmin, asyncHandler(usersController.listUsers));
router.patch('/:id/role', authenticate, requireAdmin, asyncHandler(usersController.updateRole));

export default router;

