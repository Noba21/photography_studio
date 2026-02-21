import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { authenticate, requireAdmin } from '../middleware/authMiddleware.js';
import * as galleryController from '../controllers/galleryController.js';

const router = Router();

router.get('/', asyncHandler(galleryController.list));
router.get('/:id', asyncHandler(galleryController.getOne));
router.post('/', authenticate, requireAdmin, asyncHandler(galleryController.create));
router.put('/:id', authenticate, requireAdmin, asyncHandler(galleryController.update));
router.delete('/:id', authenticate, requireAdmin, asyncHandler(galleryController.remove));

export default router;
