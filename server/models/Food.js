import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Food name is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Food description is required'],
  },
  price: {
    type: Number,
    required: [true, 'Food price is required'],
    min: [0, 'Price must be greater than 0'],
  },
  category: {
    type: String,
    required: [true, 'Food category is required'],
    enum: ['Appetizers', 'Main Course', 'Desserts', 'Beverages', 'Sides'],
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/400x300?text=Food',
  },
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: [true, 'Restaurant ID is required'],
  },
  availability: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Food', foodSchema);
