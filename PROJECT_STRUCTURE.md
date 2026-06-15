# 📁 FoodieHub - Project Structure Explanation

## Root Level Files

```
Online-Food-Ordering/
├── package.json          # Root package with scripts to run both client & server
├── .gitignore           # Git ignore rules
├── README.md            # Main documentation
├── SETUP.md             # Quick setup guide
├── FEATURES.md          # Detailed features documentation
├── setup.sh             # Automated setup script
└── PROJECT_STRUCTURE.md # This file
```

---

## 🖥️ Server (Backend) Directory

### `server/`
The Node.js/Express backend API server.

#### Configuration Files
```
server/
├── .env                 # Environment variables (created during setup)
├── .env.example         # Template for .env
├── .gitignore          # Server-specific git ignore rules
├── package.json        # Node dependencies and scripts
└── server.js           # Main Express application entry point
```

#### `server/config/`
Database and external service configurations.

```
config/
├── db.js               # MongoDB connection using Mongoose
└── cloudinary.js       # Cloudinary image upload configuration
```

**Files Purpose:**
- `db.js` - Handles MongoDB Atlas connection, sets retry policies, logs connection status
- `cloudinary.js` - Initializes Cloudinary API with credentials, used for image uploads

#### `server/models/`
Mongoose schema definitions for database collections.

```
models/
├── User.js             # User schema (name, email, password, phone, address, role)
├── Restaurant.js       # Restaurant schema (name, description, address, image, rating)
├── Food.js             # Food schema (name, description, price, category, image)
├── Cart.js             # Cart schema (userId, items array with quantities)
└── Order.js            # Order schema (userId, items, totalAmount, status, address)
```

**Key Features:**
- User model includes password hashing middleware
- Mongoose validation on all models
- Enum validation for categories and statuses
- Foreign key references with ObjectId
- Timestamps on models for tracking

#### `server/middleware/`
Express middleware functions for request/response processing.

```
middleware/
├── authMiddleware.js      # JWT verification and user extraction
├── adminMiddleware.js     # Role-based access control (admin only)
├── errorMiddleware.js     # Global error handler
└── uploadMiddleware.js    # Multer configuration for file uploads
```

**Functions:**
- `authMiddleware` - Verifies JWT token from Authorization header, extracts user info
- `adminMiddleware` - Checks if user role is 'admin', returns 403 if not
- `errorMiddleware` - Catches all errors and formats JSON response
- `uploadMiddleware` - Configures multer for image file handling (max 10MB)

#### `server/controllers/`
Business logic for handling requests.

```
controllers/
├── authController.js         # User authentication (register, login, profile)
├── userController.js         # User management (CRUD operations, stats)
├── restaurantController.js   # Restaurant operations (CRUD, image upload)
├── foodController.js         # Food items management (CRUD, search, filter)
├── cartController.js         # Shopping cart operations
└── orderController.js        # Order processing and management
```

**Key Operations:**
- `authController` - Handles registration, login, profile retrieval/update
- `userController` - Admin only, manages user list and dashboard stats
- `restaurantController` - CRUD for restaurants, Cloudinary image upload
- `foodController` - Food operations, search with regex, category filtering
- `cartController` - Add to cart, update quantities, remove items
- `orderController` - Create orders from cart, track order status, admin updates

#### `server/routes/`
Route definitions linking controllers to HTTP endpoints.

```
routes/
├── authRoutes.js         # Authentication endpoints
├── userRoutes.js         # User management endpoints (admin)
├── restaurantRoutes.js   # Restaurant CRUD endpoints
├── foodRoutes.js         # Food CRUD and search endpoints
├── cartRoutes.js         # Cart operation endpoints
└── orderRoutes.js        # Order endpoints
```

**Route Pattern:**
```
GET  /endpoint         - Retrieve data
POST /endpoint         - Create data
PUT  /endpoint/:id     - Update data
DELETE /endpoint/:id   - Delete data
```

#### `server/utils/`
Utility functions and helpers.

```
utils/
└── validators.js       # Validation functions (email, password, phone, currency formatting)
```

---

## 🎨 Client (Frontend) Directory

### `client/`
React + Vite frontend application.

#### Root Configuration Files
```
client/
├── .env                # Environment variables (API URL)
├── .env.example        # Template for .env
├── .gitignore         # Frontend git ignore rules
├── package.json       # React dependencies and scripts
├── vite.config.js     # Vite build configuration
└── public/
    └── index.html     # Main HTML file
```

#### `client/src/`
Source code directory.

```
src/
├── App.jsx            # Main React component with routing
├── main.jsx           # React DOM entry point
├── assets/            # Static assets (images, icons)
├── components/        # Reusable React components
├── pages/             # Full page components
├── context/           # Context API for state management
├── services/          # API integration
└── styles/            # CSS files
```

#### `client/src/components/`
Reusable UI components.

```
components/
├── Navbar.jsx              # Top navigation bar with user menu
├── Footer.jsx              # Footer with links and info
├── RestaurantCard.jsx      # Card component for restaurants
├── FoodCard.jsx            # Card component for food items (with Add to Cart)
├── CartItem.jsx            # Cart item with quantity controls
├── Loader.jsx              # Loading spinner component
└── ProtectedRoute.jsx      # Route guard for authenticated pages
```

**Component Features:**
- Navbar - Responsive, shows different menu based on user role
- Footer - Sticky footer with links
- Cards - Hover effects, optimized images, responsive grid
- CartItem - Quantity controls, remove functionality
- ProtectedRoute - Redirects to login if not authenticated, admin check

#### `client/src/pages/`
Full page components (routes).

```
pages/
├── Home.jsx                # Landing page with hero section, search, featured items
├── Login.jsx               # User login form
├── Register.jsx            # User registration form
├── Restaurants.jsx         # All restaurants listing with search
├── RestaurantDetails.jsx   # Restaurant details with menu
├── Cart.jsx                # Shopping cart page
├── Checkout.jsx            # Order checkout and placement
├── Orders.jsx              # User order history
├── Profile.jsx             # User profile management
├── AdminDashboard.jsx      # Admin statistics and recent orders
└── NotFound.jsx            # 404 error page
```

**Page Features:**
- Home - Hero section, search bar, featured restaurants, popular foods
- Auth Pages - Form validation, password requirements
- Restaurant/Food - Filtering by category, availability status
- Cart - Real-time calculations, item management
- Checkout - Address input, payment method selection
- Orders - Status tracking, order details
- Admin Dashboard - Statistics cards, recent orders table

#### `client/src/context/`
React Context for state management.

```
context/
├── AuthContext.jsx     # User authentication state, login/logout/register
└── CartContext.jsx     # Shopping cart state, add/remove/update items
```

**Context Management:**
- AuthContext - User info, token, login/logout functions, loading state
- CartContext - Cart items, total calculation, add/remove/update functions

#### `client/src/services/`
API integration layer using Axios.

```
services/
└── api.js              # Axios instance and API functions for all endpoints
```

**API Functions:**
```javascript
authAPI.register()
authAPI.login()
authAPI.getProfile()
authAPI.updateProfile()

restaurantAPI.getAll()
restaurantAPI.getById()
restaurantAPI.create()
restaurantAPI.update()
restaurantAPI.delete()

foodAPI.getAll()
foodAPI.getById()
foodAPI.search()
foodAPI.create()
foodAPI.update()
foodAPI.delete()

cartAPI.getCart()
cartAPI.addToCart()
cartAPI.updateCart()
cartAPI.removeFromCart()
cartAPI.clearCart()

orderAPI.createOrder()
orderAPI.getUserOrders()
orderAPI.getAllOrders()
orderAPI.getOrderById()
orderAPI.updateOrderStatus()
orderAPI.cancelOrder()

userAPI.getAll()
userAPI.getById()
userAPI.delete()
userAPI.getDashboardStats()
```

#### `client/src/styles/`
CSS stylesheets for components and pages.

```
styles/
├── global.css        # Global styles, CSS variables, theme colors
├── navbar.css        # Navbar styling
├── footer.css        # Footer styling
├── cards.css         # Card components styling
├── cartitem.css      # Cart item styling
├── loader.css        # Loading spinner animation
├── auth.css          # Authentication pages styling
└── pages.css         # Page-specific styling
```

**CSS Features:**
- CSS Variables for colors (primary: #ff6b35, secondary: #2d3436)
- Responsive design with media queries
- Animations and transitions
- Bootstrap integration
- Dark mode ready structure

**Color Theme:**
```
Primary: #ff6b35 (Orange)
Secondary: #2d3436 (Dark Gray)
Background: #f8f9fa (Light Gray)
```

---

## 🔄 Data Flow Architecture

### User Registration Flow
```
Frontend (Register.jsx)
    ↓
AuthContext.register()
    ↓
API Service (api.js)
    ↓
Express Server
    ↓
authController.register()
    ↓
User Model Validation
    ↓
MongoDB Database
    ↓
JWT Token Response
    ↓
Frontend stores token in localStorage
```

### Order Placement Flow
```
Frontend (Checkout.jsx)
    ↓
CartContext & AuthContext
    ↓
API Service
    ↓
Express Server
    ↓
orderController.createOrder()
    ↓
Validate Cart Items
    ↓
Create Order Document
    ↓
Clear User Cart
    ↓
Return Order Confirmation
    ↓
Redirect to Orders Page
```

### Admin Food Management Flow
```
Admin Dashboard
    ↓
Create Food Form
    ↓
File Upload + Form Data
    ↓
API Service (multipart/form-data)
    ↓
uploadMiddleware (Multer)
    ↓
Cloudinary Upload
    ↓
foodController.createFood()
    ↓
Food Model Creation
    ↓
MongoDB Save
    ↓
Success Response
```

---

## 📊 File Statistics

```
Backend:
- 6 models
- 6 controllers
- 6 route files
- 4 middleware files
- 1 config file

Frontend:
- 7 components
- 11 pages
- 2 context files
- 1 service file
- 8 CSS files

Total Production Files: ~50+ files
Total Lines of Code: ~5000+ lines
```

---

## 🔐 Security Layers

### Authentication Layer
```
↓
authMiddleware (JWT verification)
    ↓
    Extract user from token
    ↓
    Attach to request object
```

### Authorization Layer
```
↓
adminMiddleware (Role checking)
    ↓
    Check req.user.role === 'admin'
    ↓
    Allow or Deny access
```

### Data Validation Layer
```
↓
Schema Validation (Mongoose)
    ↓
    Input Sanitization
    ↓
    Type Checking
    ↓
    Required Fields
```

### API Security
```
↓
helmet() - Security headers
↓
cors() - Cross-origin control
↓
rateLimit() - Request throttling
↓
mongoSanitize() - Injection prevention
```

---

## 📦 Dependency Management

### Backend Dependencies
```
express - Web framework
mongoose - MongoDB ODM
bcryptjs - Password hashing
jsonwebtoken - JWT auth
cors - Cross-origin
helmet - Security headers
cloudinary - Image hosting
express-rate-limit - Rate limiting
multer - File upload
```

### Frontend Dependencies
```
react - UI library
react-dom - React rendering
react-router-dom - Routing
axios - HTTP client
bootstrap - UI framework
react-toastify - Notifications
```

### Dev Dependencies
```
nodemon - Auto-reload (backend)
vite - Build tool (frontend)
```

---

## 🚀 Build & Deployment Structure

### Frontend Build Output
```
client/dist/
├── index.html
├── assets/
│   ├── js/
│   │   └── main.*.js (minified)
│   ├── css/
│   │   └── style.*.css (minified)
│   └── images/
└── vite.svg
```

### Backend Production
```
server/
├── server.js
├── All source files
├── node_modules/
├── .env (production)
└── package.json
```

---

## 📚 Key Concepts & Patterns Used

### Design Patterns
1. **MVC Pattern** - Models, Views (pages), Controllers
2. **Context API** - Global state management
3. **Middleware Pattern** - Request processing pipeline
4. **REST API** - RESTful endpoint design
5. **Component Composition** - Reusable UI components

### Best Practices
1. **Separation of Concerns** - Business logic vs UI
2. **DRY Principle** - Reusable functions and components
3. **Error Handling** - Comprehensive error catching
4. **Security First** - Validation and authentication
5. **Responsive Design** - Mobile-first approach
6. **Performance** - Optimized renders and queries
7. **Code Organization** - Logical folder structure

---

## 🎯 Quick Navigation

| Functionality | Frontend File | Backend File |
|---|---|---|
| User Auth | Login.jsx, Register.jsx | authController.js |
| Shopping Cart | Cart.jsx | cartController.js |
| Restaurants | Restaurants.jsx | restaurantController.js |
| Food Items | RestaurantDetails.jsx | foodController.js |
| Orders | Orders.jsx | orderController.js |
| Profile | Profile.jsx | authController.js |
| Admin Panel | AdminDashboard.jsx | userController.js |

---

**FoodieHub Project Structure - v1.0.0** 🎉
