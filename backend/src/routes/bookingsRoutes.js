import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { authenticate, requireAdmin } from '../middleware/authMiddleware.js';
import * as bookingsController from '../controllers/bookingsController.js';

const router = Router();

// Client
router.post('/', authenticate, asyncHandler(bookingsController.create));
router.get('/my', authenticate, asyncHandler(bookingsController.myBookings));
router.delete('/:id', authenticate, asyncHandler(bookingsController.cancelOwn));

// Admin
router.get('/', authenticate, requireAdmin, asyncHandler(bookingsController.list));
router.get('/:id', authenticate, requireAdmin, asyncHandler(bookingsController.getOne));
router.patch('/:id', authenticate, requireAdmin, asyncHandler(bookingsController.updateStatus));

export default router;
