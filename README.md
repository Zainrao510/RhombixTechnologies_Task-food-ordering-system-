# 🍔 FoodieHub - Online Food Ordering System

## 📌 Project Overview

FoodieHub is a full-stack Online Food Ordering System developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). The platform allows users to browse restaurants, explore food menus, add items to a cart, place orders, and track their order history. Administrators can manage restaurants, food items, users, and orders through a dedicated dashboard.

This project was developed as part of an internship task at **Rhombix Technologies**.

---

## 🚀 Features

### User Features

* User Registration & Login
* JWT Authentication
* Browse Restaurants
* Search Food Items
* View Restaurant Details
* Add Items to Cart
* Update Cart Quantity
* Remove Items from Cart
* Place Orders
* View Order History
* User Profile Management
* Responsive Design

### Admin Features

* Admin Dashboard
* Manage Restaurants
* Manage Food Items
* Manage Users
* Manage Orders
* Update Order Status
* Dashboard Statistics

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* React Router DOM
* Axios
* Context API
* Bootstrap 5
* React Toastify

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Authentication & Security

* JWT Authentication
* bcryptjs
* CORS
* Helmet

### Media Management

* Cloudinary

---

## 📂 Project Structure

```text
Online-Food-Ordering/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── styles/
│   │
│   ├── public/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed.js
│   └── package.json
│
├── package.json
└── README.md
```

---

## ⚙️ Installation Guide

### 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

```bash
cd Online-Food-Ordering
```

---

### 2. Install Dependencies

Root Directory:

```bash
npm install
```

Frontend:

```bash
cd client
npm install
```

Backend:

```bash
cd ../server
npm install
```

---

### 3. Configure Environment Variables

Create `.env` file inside the server folder.

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

### 4. Start Application

From project root:

```bash
npm run dev
```

Frontend:

```text
http://localhost:3000
```

Backend:

```text
http://localhost:5000
```

---

## 🗄️ Database Models

### User

* Name
* Email
* Password
* Phone
* Address
* Role

### Restaurant

* Name
* Description
* Address
* Phone
* Image
* Rating

### Food Item

* Name
* Description
* Price
* Category
* Image
* Restaurant ID

### Cart

* User ID
* Food Items
* Quantity

### Order

* User ID
* Order Items
* Total Amount
* Delivery Address
* Status

---

## 🔑 Authentication

The application uses JWT-based authentication.

Features include:

* Secure Registration
* Secure Login
* Password Hashing using bcryptjs
* Protected Routes
* Role-Based Access Control

---

## 📡 REST API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
PUT  /api/auth/profile
```

### Restaurants

```http
GET    /api/restaurants
GET    /api/restaurants/:id
POST   /api/restaurants
PUT    /api/restaurants/:id
DELETE /api/restaurants/:id
```

### Food Items

```http
GET    /api/foods
GET    /api/foods/:id
POST   /api/foods
PUT    /api/foods/:id
DELETE /api/foods/:id
```

### Cart

```http
GET    /api/cart
POST   /api/cart/add
PUT    /api/cart/update/:id
DELETE /api/cart/remove/:id
DELETE /api/cart/clear
```

### Orders

```http
POST   /api/orders
GET    /api/orders/myorders
GET    /api/orders
PUT    /api/orders/:id/status
```

---

## 🔒 Security Features

* JWT Authentication
* Password Hashing
* Protected API Routes
* CORS Configuration
* Helmet Security Middleware
* Input Validation

---

## 📸 Screenshots

Add screenshots here after deployment.

### Home Page

![Home](screenshots/home.png)

### Restaurants

![Restaurants](screenshots/restaurants.png)

### Cart

![Cart](screenshots/cart.png)

### Admin Dashboard

![Dashboard](screenshots/dashboard.png)

---

## 🌟 Future Enhancements

* Online Payment Gateway Integration
* Live Order Tracking
* Food Reviews & Ratings
* Wishlist/Favorites
* Push Notifications
* Multi-Vendor Support

---

## 👨‍💻 Developer

**Khurram Shahzad**

Software Engineering Student

---

## 🏢 Internship Project

This project was completed as part of the internship program at **Rhombix Technologies**.

---

## 📜 License

This project is created for educational and internship purposes.
