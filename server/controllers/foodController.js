import Food from '../models/Food.js';
import cloudinary from '../config/cloudinary.js';

export const getAllFoods = async (req, res) => {
  try {
    const { category, restaurant } = req.query;
    let query = {};

    if (category) query.category = category;
    if (restaurant) query.restaurantId = restaurant;

    const foods = await Food.find(query).populate('restaurantId');
    res.status(200).json({ success: true, count: foods.length, foods });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate('restaurantId');
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }
    res.status(200).json({ success: true, food });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const searchFood = async (req, res) => {
  try {
    const { name, category } = req.query;
    let query = { availability: true };

    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }

    if (category) {
      query.category = category;
    }

    const foods = await Food.find(query).populate('restaurantId');
    res.status(200).json({ success: true, count: foods.length, foods });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createFood = async (req, res) => {
  try {
    const { name, description, price, category, restaurantId, availability } = req.body;

    if (!name || !description || !price || !category || !restaurantId) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (price <= 0) {
      return res.status(400).json({ message: 'Price must be greater than 0' });
    }

    let image = 'https://via.placeholder.com/400x300?text=Food';

    if (req.file) {
      const result = await cloudinary.uploader.upload_stream(
        { resource_type: 'auto' },
        async (error, result) => {
          if (error) {
            return res.status(500).json({ message: 'Image upload failed' });
          }
          image = result.secure_url;
        }
      );
      result.end(req.file.buffer);
    }

    const food = await Food.create({
      name,
      description,
      price,
      category,
      restaurantId,
      image,
      availability: availability !== undefined ? availability : true,
    });

    res.status(201).json({
      success: true,
      message: 'Food item created successfully',
      food,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateFood = async (req, res) => {
  try {
    const { name, description, price, category, availability } = req.body;
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      { name, description, price, category, availability },
      { new: true, runValidators: true }
    );

    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Food updated successfully',
      food,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteFood = async (req, res) => {
  try {
    await Food.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Food deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
