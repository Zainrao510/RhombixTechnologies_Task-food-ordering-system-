import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Restaurant from './models/Restaurant.js';
import Food from './models/Food.js';
import connectDB from './config/db.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Restaurant.deleteMany({});
    await Food.deleteMany({});

    console.log('📝 Creating sample restaurants...');

    // Sample restaurants
    const restaurants = await Restaurant.create([
      {
        name: 'Burger Haven',
        description: 'Best burgers in town with premium ingredients',
        address: '123 Main Street, Downtown',
        phone: '+1-555-1001',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
        rating: 4.5,
        isActive: true,
      },
      {
        name: 'Pizza Palace',
        description: 'Authentic Italian pizzas made with love',
        address: '456 Oak Avenue, Midtown',
        phone: '+1-555-1002',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
        rating: 4.7,
        isActive: true,
      },
      {
        name: 'Sushi Express',
        description: 'Fresh sushi and Asian fusion cuisine',
        address: '789 Maple Road, Downtown',
        phone: '+1-555-1003',
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
        rating: 4.6,
        isActive: true,
      },
      {
        name: 'Taco Fiesta',
        description: 'Delicious Mexican street food and tacos',
        address: '321 Pine Street, Uptown',
        phone: '+1-555-1004',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
        rating: 4.4,
        isActive: true,
      },
      {
        name: 'Chicken Grill',
        description: 'Grilled chicken dishes and Indian cuisine',
        address: '654 Elm Road, Downtown',
        phone: '+1-555-1005',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
        rating: 4.8,
        isActive: true,
      },
    ]);

    console.log(`✅ Created ${restaurants.length} restaurants`);

    console.log('🍜 Creating sample food items...');

    // Sample food items
    const foods = await Food.create([
      // Burger Haven foods
      {
        name: 'Classic Burger',
        description: 'Juicy beef patty with lettuce, tomato, and cheese',
        price: 8.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop',
        restaurantId: restaurants[0]._id,
        availability: true,
      },
      {
        name: 'Double Cheese Burger',
        description: 'Two beef patties with double cheese',
        price: 11.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1550547990-25967502a51d?w=300&h=200&fit=crop',
        restaurantId: restaurants[0]._id,
        availability: true,
      },
      {
        name: 'French Fries',
        description: 'Crispy golden fries',
        price: 3.99,
        category: 'Sides',
        image: 'https://images.unsplash.com/photo-1585238341710-4b4e6784d563?w=300&h=200&fit=crop',
        restaurantId: restaurants[0]._id,
        availability: true,
      },
      // Pizza Palace foods
      {
        name: 'Margherita Pizza',
        description: 'Fresh mozzarella, basil, and tomato sauce',
        price: 12.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1573520111559-f74b2ace3615?w=300&h=200&fit=crop',
        restaurantId: restaurants[1]._id,
        availability: true,
      },
      {
        name: 'Pepperoni Pizza',
        description: 'Spicy pepperoni with melted cheese',
        price: 14.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07f04a?w=300&h=200&fit=crop',
        restaurantId: restaurants[1]._id,
        availability: true,
      },
      {
        name: 'Vegetarian Pizza',
        description: 'Mixed vegetables on a thin crust',
        price: 13.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1511689915169-34f9274ad435?w=300&h=200&fit=crop',
        restaurantId: restaurants[1]._id,
        availability: true,
      },
      // Sushi Express foods
      {
        name: 'California Roll',
        description: 'Crab, avocado, and cucumber roll',
        price: 9.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=200&fit=crop',
        restaurantId: restaurants[2]._id,
        availability: true,
      },
      {
        name: 'Salmon Nigiri',
        description: 'Fresh salmon on seasoned rice',
        price: 10.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1580959375944-abd7e991f971?w=300&h=200&fit=crop',
        restaurantId: restaurants[2]._id,
        availability: true,
      },
      {
        name: 'Spicy Tuna Roll',
        description: 'Spiced tuna with sriracha mayo',
        price: 11.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=300&h=200&fit=crop',
        restaurantId: restaurants[2]._id,
        availability: true,
      },
      // Taco Fiesta foods
      {
        name: 'Beef Tacos',
        description: 'Three seasoned beef tacos with toppings',
        price: 7.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561a1a?w=300&h=200&fit=crop',
        restaurantId: restaurants[3]._id,
        availability: true,
      },
      {
        name: 'Fish Tacos',
        description: 'Crispy fish tacos with cabbage slaw',
        price: 8.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1542183333-cc67c50ae664?w=300&h=200&fit=crop',
        restaurantId: restaurants[3]._id,
        availability: true,
      },
      {
        name: 'Chicken Quesadilla',
        description: 'Grilled tortilla with chicken and cheese',
        price: 9.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300&h=200&fit=crop',
        restaurantId: restaurants[3]._id,
        availability: true,
      },
      // Chicken Grill foods
      {
        name: 'Tandoori Chicken',
        description: 'Marinated chicken cooked in tandoor',
        price: 13.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=200&fit=crop',
        restaurantId: restaurants[4]._id,
        availability: true,
      },
      {
        name: 'Butter Chicken',
        description: 'Chicken in creamy butter sauce',
        price: 12.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1534080564955-3e4afbb3e8a1?w=300&h=200&fit=crop',
        restaurantId: restaurants[4]._id,
        availability: true,
      },
      {
        name: 'Biryani',
        description: 'Fragrant rice cooked with chicken',
        price: 11.99,
        category: 'Main Course',
        image: 'https://images.unsplash.com/photo-1589985643453-aa5e2b9c8c1d?w=300&h=200&fit=crop',
        restaurantId: restaurants[4]._id,
        availability: true,
      },
    ]);

    console.log(`✅ Created ${foods.length} food items`);

    console.log('\n🎉 Database seeding completed successfully!');
    console.log(`   📍 Restaurants: ${restaurants.length}`);
    console.log(`   🍽️  Food Items: ${foods.length}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
