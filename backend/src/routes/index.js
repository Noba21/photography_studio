/**
 * Mount all API routes under /api.
 */
import { Router } from 'express';
import authRoutes from './authRoutes.js';
import galleryRoutes from './galleryRoutes.js';
import packagesRoutes from './packagesRoutes.js';
import bookingsRoutes from './bookingsRoutes.js';
import contactRoutes from './contactRoutes.js';
import usersRoutes from './usersRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/gallery', galleryRoutes);
router.use('/packages', packagesRoutes);
router.use('/bookings', bookingsRoutes);
router.use('/contact', contactRoutes);
router.use('/users', usersRoutes);

export default router;
