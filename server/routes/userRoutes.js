import express from 'express';
import { getAllUsers, getUserById, deleteUser, getDashboardStats } from '../controllers/userController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import adminMiddleware from '../middleware/adminMiddleware.js';

const router = express.Router();

router.get('/', authMiddleware, adminMiddleware, getAllUsers);
router.get('/:id', authMiddleware, adminMiddleware, getUserById);
router.delete('/:id', authMiddleware, adminMiddleware, deleteUser);
router.get('/stats/dashboard', authMiddleware, adminMiddleware, getDashboardStats);

export default router;
