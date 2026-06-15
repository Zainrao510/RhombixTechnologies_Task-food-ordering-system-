import express from 'express';
import {
  getAllRestaurants,
  getRestaurantById,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} from '../controllers/restaurantController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import adminMiddleware from '../middleware/adminMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getAllRestaurants);
router.get('/:id', getRestaurantById);
router.post('/', authMiddleware, adminMiddleware, upload.single('image'), createRestaurant);
router.put('/:id', authMiddleware, adminMiddleware, updateRestaurant);
router.delete('/:id', authMiddleware, adminMiddleware, deleteRestaurant);

export default router;
