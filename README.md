# 🍔 FoodieHub - Online Food Ordering System

A modern, production-ready full-stack food ordering platform built with React, Node.js, Express, and MongoDB.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Database Models](#database-models)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Deployment Guide](#deployment-guide)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

### User Features

- **Authentication & Authorization**
  - User registration and login
  - JWT-based authentication
  - Password hashing with bcryptjs
  - Role-based access control

- **Restaurant Browsing**
  - View all restaurants
  - Search restaurants by name
  - Restaurant detail pages with ratings
  - Filter menu items by category

- **Food Selection**
  - Browse all food items
  - Search by food name and category
  - View food details and prices
  - Real-time availability status

- **Shopping Cart**
  - Add/remove items from cart
  - Update item quantities
  - Real-time total calculation
  - Clear cart functionality

- **Checkout & Orders**
  - Place orders with delivery address
  - Multiple payment methods (Card, Cash on Delivery)
  - Order history
  - Order status tracking (Pending, Preparing, Out for Delivery, Delivered)
  - Cancel order functionality

- **User Profile**
  - View and update profile information
  - Change password
  - Save delivery addresses

### Admin Features

- **Admin Dashboard**
  - View total statistics (Users, Orders, Restaurants, Revenue)
  - Monitor recent orders
  - Track revenue

- **Admin Management**
  - Manage users (View, Delete)
  - Manage restaurants (Create, Read, Update, Delete)
  - Manage food items (Create, Read, Update, Delete)
  - Manage orders (View all, Update status, Cancel)

- **Image Upload**
  - Upload restaurant and food images
  - Cloudinary integration

---

## 🛠 Tech Stack

### Frontend
- **React.js** - UI Library
- **Vite** - Build tool
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **Bootstrap 5** - UI Framework
- **React Toastify** - Notifications

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Cloudinary** - Image storage
- **Helmet** - Security
- **CORS** - Cross-origin requests
- **Express Rate Limit** - Rate limiting

---

## 📁 Project Structure

```
food-ordering-system/
│
├── client/
│   ├── public/
│   │   └── index.html
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── RestaurantCard.jsx
│   │   │   ├── FoodCard.jsx
│   │   │   ├── CartItem.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Restaurants.jsx
│   │   │   ├── RestaurantDetails.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Orders.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── NotFound.jsx
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── styles/
│   │   │   ├── global.css
│   │   │   ├── navbar.css
│   │   │   ├── footer.css
│   │   │   ├── cards.css
│   │   │   ├── cartitem.css
│   │   │   ├── loader.css
│   │   │   ├── auth.css
│   │   │   └── pages.css
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── .env
│
├── server/
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── restaurantController.js
│   │   ├── foodController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── adminMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── uploadMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Restaurant.js
│   │   ├── Food.js
│   │   ├── Cart.js
│   │   └── Order.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── restaurantRoutes.js
│   │   ├── foodRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   │
│   ├── utils/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## 📊 Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  address: String,
  role: String (user/admin),
  createdAt: Date
}
```

### Restaurant
```javascript
{
  name: String,
  description: String,
  address: String,
  phone: String,
  image: String,
  rating: Number,
  isActive: Boolean,
  createdAt: Date
}
```

### Food
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  image: String,
  restaurantId: ObjectId,
  availability: Boolean,
  createdAt: Date
}
```

### Cart
```javascript
{
  userId: ObjectId,
  items: [
    {
      foodId: ObjectId,
      quantity: Number,
      price: Number
    }
  ],
  createdAt: Date
}
```

### Order
```javascript
{
  userId: ObjectId,
  items: [
    {
      foodId: ObjectId,
      name: String,
      quantity: Number,
      price: Number
    }
  ],
  totalAmount: Number,
  deliveryAddress: String,
  paymentMethod: String,
  status: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account
- Cloudinary account

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/foodiehub?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

---

## ⚙️ Configuration

### MongoDB Atlas Setup
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Create a database user
4. Get connection string
5. Add to `.env` as `MONGODB_URI`

### Cloudinary Setup
1. Create account at [Cloudinary](https://cloudinary.com)
2. Get Cloud Name, API Key, API Secret
3. Add to `.env` file

### JWT Secret
Generate a strong JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 🏃 Running the Application

### Development Mode

**Backend:**
```bash
cd server
npm run dev
```
Server will run on `http://localhost:5000`

**Frontend (in another terminal):**
```bash
cd client
npm run dev
```
Frontend will run on `http://localhost:3000`

### Production Build

**Backend:**
```bash
cd server
npm start
```

**Frontend:**
```bash
cd client
npm run build
npm run preview
```

---

## 📡 API Documentation

### Authentication Endpoints

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Profile
```
GET /api/auth/profile
Authorization: Bearer {token}
```

#### Update Profile
```
PUT /api/auth/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Jane Doe",
  "phone": "9876543210",
  "address": "123 Main St"
}
```

### Restaurants Endpoints

#### Get All Restaurants
```
GET /api/restaurants
```

#### Get Restaurant by ID
```
GET /api/restaurants/{id}
```

#### Create Restaurant (Admin)
```
POST /api/restaurants
Authorization: Bearer {admin_token}
Content-Type: multipart/form-data

{
  "name": "Pizza Palace",
  "description": "Best pizzas in town",
  "address": "123 Main St",
  "phone": "1234567890",
  "image": (file)
}
```

#### Update Restaurant (Admin)
```
PUT /api/restaurants/{id}
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "name": "Pizza Palace Updated",
  "description": "Updated description",
  "address": "456 Oak Ave",
  "phone": "0987654321",
  "isActive": true
}
```

#### Delete Restaurant (Admin)
```
DELETE /api/restaurants/{id}
Authorization: Bearer {admin_token}
```

### Foods Endpoints

#### Get All Foods
```
GET /api/foods?category=Main%20Course&restaurant={restaurantId}
```

#### Get Food by ID
```
GET /api/foods/{id}
```

#### Search Foods
```
GET /api/foods/search?name=pizza&category=Main%20Course
```

#### Create Food (Admin)
```
POST /api/foods
Authorization: Bearer {admin_token}
Content-Type: multipart/form-data

{
  "name": "Pepperoni Pizza",
  "description": "Classic pizza",
  "price": 299,
  "category": "Main Course",
  "restaurantId": "{restaurantId}",
  "image": (file)
}
```

#### Update Food (Admin)
```
PUT /api/foods/{id}
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "name": "Pepperoni Pizza",
  "description": "Updated description",
  "price": 349,
  "category": "Main Course",
  "availability": true
}
```

#### Delete Food (Admin)
```
DELETE /api/foods/{id}
Authorization: Bearer {admin_token}
```

### Cart Endpoints

#### Get Cart
```
GET /api/cart
Authorization: Bearer {token}
```

#### Add to Cart
```
POST /api/cart/add
Authorization: Bearer {token}
Content-Type: application/json

{
  "foodId": "{foodId}",
  "quantity": 2
}
```

#### Update Cart Item
```
PUT /api/cart/update/{itemId}
Authorization: Bearer {token}
Content-Type: application/json

{
  "quantity": 3
}
```

#### Remove from Cart
```
DELETE /api/cart/remove/{itemId}
Authorization: Bearer {token}
```

#### Clear Cart
```
DELETE /api/cart/clear
Authorization: Bearer {token}
```

### Orders Endpoints

#### Create Order
```
POST /api/orders
Authorization: Bearer {token}
Content-Type: application/json

{
  "deliveryAddress": "123 Main St, City",
  "paymentMethod": "Cash on Delivery"
}
```

#### Get My Orders
```
GET /api/orders/myorders
Authorization: Bearer {token}
```

#### Get All Orders (Admin)
```
GET /api/orders
Authorization: Bearer {admin_token}
```

#### Get Order by ID
```
GET /api/orders/{id}
Authorization: Bearer {token}
```

#### Update Order Status (Admin)
```
PUT /api/orders/{id}/status
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "status": "Preparing"
}
```

#### Cancel Order
```
PUT /api/orders/{id}/cancel
Authorization: Bearer {token}
```

---

## 🌐 Deployment Guide

### Frontend Deployment (Vercel)

1. Create account at [Vercel](https://vercel.com)
2. Connect GitHub repository
3. Set environment variables in Vercel dashboard
4. Deploy automatically on push

### Backend Deployment (Render)

1. Create account at [Render](https://render.com)
2. Create new Web Service
3. Connect GitHub repository
4. Set environment variables
5. Deploy

### Environment Variables for Production

**Backend (Render):**
```
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=your_secure_jwt_secret
PORT=3000
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

**Frontend (Vercel):**
```
VITE_API_URL=https://your-backend-url/api
```

---

## 🔒 Security Features

- ✅ JWT Authentication
- ✅ Password Hashing (bcryptjs)
- ✅ Input Validation
- ✅ Helmet.js for security headers
- ✅ CORS protection
- ✅ Rate limiting
- ✅ MongoDB sanitization
- ✅ Protected routes
- ✅ Role-based access control

---

## 📦 Key Dependencies

### Backend
- express: ^4.18.2
- mongoose: ^7.0.0
- jsonwebtoken: ^9.0.0
- bcryptjs: ^2.4.3
- cors: ^2.8.5
- helmet: ^7.0.0
- cloudinary: ^1.33.0

### Frontend
- react: ^18.2.0
- react-router-dom: ^6.11.0
- axios: ^1.4.0
- bootstrap: ^5.3.0
- react-toastify: ^9.1.2

---

## 📝 Sample Test Credentials

After setting up, you can use these for testing:

**User Account:**
```
Email: user@example.com
Password: password123
```

**Admin Account:**
```
Email: admin@example.com
Password: admin@123
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 📞 Support

For support, email support@foodiehub.com or open an issue on GitHub.

---

## 🎉 Acknowledgments

- React community
- Node.js community
- Bootstrap team
- Cloudinary for image hosting
- MongoDB for database

---

**Built with ❤️ by FoodieHub Team**

**Version:** 1.0.0
**Last Updated:** 2024
