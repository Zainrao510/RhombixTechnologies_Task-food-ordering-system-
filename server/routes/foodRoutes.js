import express from 'express';
import {
  getAllFoods,
  getFoodById,
  searchFood,
  createFood,
  updateFood,
  deleteFood,
} from '../controllers/foodController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import adminMiddleware from '../middleware/adminMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getAllFoods);
router.get('/search', searchFood);
router.get('/:id', getFoodById);
router.post('/', authMiddleware, adminMiddleware, upload.single('image'), createFood);
router.put('/:id', authMiddleware, adminMiddleware, updateFood);
router.delete('/:id', authMiddleware, adminMiddleware, deleteFood);

export default router;
