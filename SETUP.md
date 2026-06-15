# 🚀 FoodieHub - Quick Start Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download](https://git-scm.com/)

## Step 1: Create Required Accounts

### MongoDB Atlas Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (Free tier available)
4. Go to Database Access and create a database user
5. Go to Network Access and add your IP (or 0.0.0.0 for testing)
6. Click "Connect" and copy the connection string
7. Replace `<username>` and `<password>` with your database user credentials

### Cloudinary Setup
1. Go to [Cloudinary](https://cloudinary.com)
2. Create a free account
3. Navigate to Dashboard
4. Copy your Cloud Name, API Key, and API Secret

## Step 2: Clone the Project

```bash
git clone <repository-url>
cd Online-Food-Ordering
```

## Step 3: Backend Setup

### 3.1 Navigate to Server Directory
```bash
cd server
```

### 3.2 Install Dependencies
```bash
npm install
```

### 3.3 Create Environment File
```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

### 3.4 Configure Environment Variables

Open `server/.env` and update with your credentials:

```env
MONGODB_URI=mongodb+srv://your_username:your_password@cluster0.mongodb.net/foodiehub?retryWrites=true&w=majority
JWT_SECRET=your_generated_secret_key_min_32_characters
PORT=5000
CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 3.5 Start Backend Server

```bash
# Development mode with auto-reload
npm run dev

# OR Production mode
npm start
```

✅ Backend should be running at `http://localhost:5000`

---

## Step 4: Frontend Setup

### 4.1 Open New Terminal and Navigate to Client
```bash
cd client
```

### 4.2 Install Dependencies
```bash
npm install
```

### 4.3 Create Environment File
```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

### 4.4 Start Frontend Development Server

```bash
npm run dev
```

✅ Frontend should open automatically at `http://localhost:3000`

---

## Step 5: Test the Application

### Login with Default Credentials

**Regular User:**
- Email: `user@example.com`
- Password: `password123`

**Admin User:**
- Email: `admin@example.com`
- Password: `admin@123`

### First-Time Setup

1. Create a new user account via Registration
2. Add a test restaurant (as admin)
3. Add test food items
4. Browse and add items to cart
5. Place an order

---

## 📱 Features to Test

### User Features
- [ ] Register a new account
- [ ] Login with credentials
- [ ] Browse restaurants
- [ ] View restaurant details
- [ ] Search for foods
- [ ] Add items to cart
- [ ] Update cart quantities
- [ ] Proceed to checkout
- [ ] Place an order
- [ ] View order history
- [ ] Update profile
- [ ] Logout

### Admin Features
- [ ] Login as admin
- [ ] View dashboard statistics
- [ ] Create a new restaurant
- [ ] Upload restaurant image
- [ ] Create food items
- [ ] Manage food items
- [ ] View all orders
- [ ] Update order status
- [ ] View user list

---

## 🔧 Troubleshooting

### Issue: MongoDB Connection Failed

**Solution:**
1. Check MongoDB URI is correct
2. Verify IP address is whitelisted in MongoDB Atlas
3. Ensure database user password doesn't have special characters that need URL encoding
4. If it has special characters, use URL encoding (e.g., @ becomes %40)

### Issue: Cloudinary Upload Not Working

**Solution:**
1. Verify Cloudinary credentials are correct
2. Check that API Key and API Secret are in right order
3. Test credentials in Cloudinary dashboard

### Issue: CORS Error

**Solution:**
1. Make sure backend is running on port 5000
2. Verify `VITE_API_URL` in client `.env` is correct
3. Check CORS is enabled in server.js

### Issue: Port Already in Use

**Solution:**
```bash
# Find process using port 5000
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000

# Kill process
# Windows: taskkill /PID <PID> /F
# Mac/Linux: kill -9 <PID>
```

### Issue: npm install fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

---

## 📚 API Testing

Use tools like Postman or Thunder Client to test APIs:

```
Base URL: http://localhost:5000/api

# Example: Register
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210"
}
```

---

## 🎨 Customization

### Change Primary Color
Edit `client/src/styles/global.css`:
```css
:root {
  --primary-color: #ff6b35;  /* Change this */
}
```

### Change API URL for Production
Update `client/.env`:
```env
VITE_API_URL=https://your-production-api.com/api
```

---

## 📦 Building for Production

### Frontend Build
```bash
cd client
npm run build
# Output will be in dist/ folder
```

### Deploy Frontend to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy Backend to Render
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set environment variables
5. Deploy

---

## 🆘 Getting Help

If you encounter issues:

1. Check console for error messages
2. Review the README.md for detailed documentation
3. Check GitHub issues
4. Contact support: support@foodiehub.com

---

## ✅ Checklist

- [ ] Node.js installed
- [ ] MongoDB Atlas account created
- [ ] Cloudinary account created
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] .env files configured
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can access http://localhost:3000
- [ ] Can register and login

---

## 🎉 You're All Set!

Happy ordering! 🍔🍕🍜

**Enjoy building with FoodieHub!**
