import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { authenticate, requireAdmin } from '../middleware/authMiddleware.js';
import * as packagesController from '../controllers/packagesController.js';

const router = Router();

router.get('/', asyncHandler(packagesController.list));
router.get('/:id', asyncHandler(packagesController.getOne));
router.post('/', authenticate, requireAdmin, asyncHandler(packagesController.create));
router.put('/:id', authenticate, requireAdmin, asyncHandler(packagesController.update));
router.delete('/:id', authenticate, requireAdmin, asyncHandler(packagesController.remove));

export default router;
