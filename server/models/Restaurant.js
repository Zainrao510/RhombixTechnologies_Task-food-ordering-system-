import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Restaurant name is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Restaurant description is required'],
  },
  address: {
    type: String,
    required: [true, 'Restaurant address is required'],
  },
  phone: {
    type: String,
    required: [true, 'Restaurant phone is required'],
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/400x300?text=Restaurant',
  },
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Restaurant', restaurantSchema);
