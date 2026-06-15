# 📋 FoodieHub - Quick Reference Guide

## 🚀 Quick Start Commands

### Install Everything
```bash
npm install-all
```

### Run Development Servers
```bash
# Run both backend and frontend
npm run dev

# OR run separately
npm run dev-server    # Terminal 1 - Backend on port 5000
npm run dev-client    # Terminal 2 - Frontend on port 3000
```

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

---

## 🌐 API Quick Reference

### Base URL
```
Development: http://localhost:5000/api
Production: https://your-backend-url/api
```

### Headers
```
Content-Type: application/json
Authorization: Bearer {JWT_TOKEN}
```

---

## 🔐 Authentication API

### Register
```bash
POST /auth/register
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210"
}
Response: { token, user }
```

### Login
```bash
POST /auth/login
Body: {
  "email": "john@example.com",
  "password": "password123"
}
Response: { token, user }
```

### Get Profile
```bash
GET /auth/profile
Headers: Authorization: Bearer {token}
Response: { user }
```

### Update Profile
```bash
PUT /auth/profile
Headers: Authorization: Bearer {token}
Body: {
  "name": "Jane Doe",
  "phone": "9876543210",
  "address": "123 Main St"
}
Response: { user }
```

---

## 🏪 Restaurant API

### Get All
```bash
GET /restaurants
Response: { restaurants }
```

### Get by ID
```bash
GET /restaurants/{id}
Response: { restaurant }
```

### Create (Admin)
```bash
POST /restaurants
Headers: Authorization: Bearer {admin_token}
Content-Type: multipart/form-data
Body: {
  name, description, address, phone, image
}
```

### Update (Admin)
```bash
PUT /restaurants/{id}
Body: { name, description, address, phone, isActive }
```

### Delete (Admin)
```bash
DELETE /restaurants/{id}
```

---

## 🍕 Food API

### Get All
```bash
GET /foods
Query: ?category=Main%20Course&restaurant={id}
```

### Search
```bash
GET /foods/search
Query: ?name=pizza&category=Main%20Course
```

### Get by ID
```bash
GET /foods/{id}
```

### Create (Admin)
```bash
POST /foods
Content-Type: multipart/form-data
Body: { name, description, price, category, restaurantId, image }
```

### Update (Admin)
```bash
PUT /foods/{id}
Body: { name, description, price, category, availability }
```

### Delete (Admin)
```bash
DELETE /foods/{id}
```

---

## 🛒 Cart API

### Get Cart
```bash
GET /cart
Response: { cart }
```

### Add to Cart
```bash
POST /cart/add
Body: { "foodId": "{id}", "quantity": 2 }
```

### Update Cart Item
```bash
PUT /cart/update/{itemId}
Body: { "quantity": 3 }
```

### Remove from Cart
```bash
DELETE /cart/remove/{itemId}
```

### Clear Cart
```bash
DELETE /cart/clear
```

---

## 📦 Order API

### Create Order
```bash
POST /orders
Body: {
  "deliveryAddress": "123 Main St, City",
  "paymentMethod": "Cash on Delivery"
}
```

### Get My Orders
```bash
GET /orders/myorders
```

### Get All Orders (Admin)
```bash
GET /orders
```

### Get Order by ID
```bash
GET /orders/{id}
```

### Update Status (Admin)
```bash
PUT /orders/{id}/status
Body: { "status": "Preparing" }
Status values: Pending, Preparing, Out for Delivery, Delivered, Cancelled
```

### Cancel Order
```bash
PUT /orders/{id}/cancel
```

---

## 👥 User API (Admin Only)

### Get All Users
```bash
GET /users
```

### Get User by ID
```bash
GET /users/{id}
```

### Delete User
```bash
DELETE /users/{id}
```

### Get Dashboard Stats
```bash
GET /users/stats/dashboard
```

---

## 📱 Frontend Routes

### Public Routes
```
/ - Home
/login - Login
/register - Register
/restaurants - All Restaurants
/restaurants/:id - Restaurant Details
```

### Protected Routes (User)
```
/cart - Shopping Cart
/checkout - Order Checkout
/orders - My Orders
/profile - User Profile
```

### Protected Routes (Admin)
```
/admin/dashboard - Admin Dashboard
```

---

## 🔑 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/foodiehub
JWT_SECRET=your_secret_key_min_32_chars
PORT=5000
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

---

## 🎨 Styling Quick Reference

### Primary Colors
```
Primary: #ff6b35 (Orange)
Secondary: #2d3436 (Dark Gray)
Background: #f8f9fa (Light Gray)
```

### CSS Classes
```
.btn-custom - Primary button
.btn-outline-custom - Outline button
.text-custom - Primary text color
.section-title - Section heading
```

---

## 🧪 Testing Credentials

### Regular User
```
Email: user@example.com
Password: password123
```

### Admin User
```
Email: admin@example.com
Password: admin@123
```

---

## 🐛 Common Issues & Fixes

### MongoDB Connection Failed
```bash
# Check connection string in .env
# Whitelist IP in MongoDB Atlas
# Verify database user credentials
```

### Port Already in Use
```bash
# Check what's using the port
netstat -ano | findstr :5000

# Kill process
taskkill /PID <PID> /F
```

### CORS Error
```bash
# Ensure backend is running on port 5000
# Check VITE_API_URL in frontend .env
# Verify cors() is enabled in server.js
```

### npm Dependencies Not Installing
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 📊 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "status": 400
}
```

---

## 🔄 Common Workflows

### User Registration & Login Workflow
```
1. User fills registration form
2. POST /auth/register
3. Receive JWT token
4. Store token in localStorage
5. Redirected to home
6. Navigate to /login
7. POST /auth/login
8. Receive JWT token
9. Access protected routes
```

### Ordering Workflow
```
1. Browse restaurants
2. View restaurant menu
3. Add items to cart
4. View cart
5. Proceed to checkout
6. Enter delivery address
7. POST /orders (create order)
8. Navigate to /orders
9. View order status
10. Order delivered
```

### Admin Management Workflow
```
1. Login as admin
2. Navigate to /admin/dashboard
3. View statistics
4. Create restaurant
5. Add food items
6. Upload images
7. Manage orders
8. Update order status
```

---

## 🚀 Deployment Commands

### Vercel (Frontend)
```bash
npm install -g vercel
vercel
```

### Render (Backend)
```
1. Push to GitHub
2. Create new Web Service on Render
3. Connect GitHub repo
4. Set environment variables
5. Deploy
```

---

## 📚 File Quick Navigation

```
Frontend Components → src/components/
Frontend Pages → src/pages/
Frontend Styles → src/styles/
Backend Models → server/models/
Backend Controllers → server/controllers/
Backend Routes → server/routes/
Backend Config → server/config/
```

---

## 💡 Tips & Tricks

1. **Debug API Calls**
   - Check browser DevTools Network tab
   - Use console.log in axios interceptor

2. **Test Locally**
   - Use Postman or Thunder Client
   - Test all API endpoints before deployment

3. **Monitor Errors**
   - Check backend terminal for server errors
   - Check browser console for frontend errors
   - Check MongoDB logs for database errors

4. **Optimize Performance**
   - Use image optimization in Cloudinary
   - Implement pagination for large datasets
   - Use React.memo for components

5. **Security**
   - Never commit .env files
   - Rotate JWT secrets regularly
   - Validate all user inputs
   - Use HTTPS in production

---

## 📞 Support & Resources

- **Documentation**: See README.md
- **Setup Guide**: See SETUP.md
- **Features**: See FEATURES.md
- **Project Structure**: See PROJECT_STRUCTURE.md
- **Implementation Status**: See IMPLEMENTATION_CHECKLIST.md

---

**FoodieHub Quick Reference - v1.0.0** 🚀

Last Updated: 2024
