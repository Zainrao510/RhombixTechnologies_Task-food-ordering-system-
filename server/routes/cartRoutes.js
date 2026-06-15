import express from 'express';
import {
  getCart,
  addToCart,
  updateCart,
  removeFromCart,
  clearCart,
} from '../controllers/cartController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authMiddleware, getCart);
router.post('/add', authMiddleware, addToCart);
router.put('/update/:id', authMiddleware, updateCart);
router.delete('/remove/:id', authMiddleware, removeFromCart);
router.delete('/clear', authMiddleware, clearCart);

export default router;
