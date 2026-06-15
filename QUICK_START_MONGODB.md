# 🍔 FoodieHub - Quick Start Checklist

## ✅ COMPLETED
- [x] Frontend running on http://localhost:3000
- [x] Backend listening on http://localhost:5000
- [x] All dependencies installed
- [x] Project structure created

## ⏳ NEED TO DO
- [ ] Set up MongoDB Atlas (5 minutes)
- [ ] Configure `.env` file with MongoDB credentials
- [ ] Verify backend connects to database

---

## 🚀 MongoDB Setup (Copy & Paste Guide)

### 1. Create Account
Visit: https://www.mongodb.com/cloud/atlas/register

### 2. Create Cluster
- Select "Shared" (Free tier)
- Choose default region
- Click Create (wait 5-10 minutes)

### 3. Create Database User
**In MongoDB Atlas → Security → Database Access:**
```
Username: foodiehub
Password: foodiehub2026
Role: Atlas admin
```

### 4. Whitelist Your IP
**In MongoDB Atlas → Security → Network Access:**
- Click "Add IP Address"
- Option A: "Add Current IP Address"
- Option B: Use "0.0.0.0/0" (development only)

### 5. Get Connection String
**In MongoDB Atlas → Database → Connect:**
- Click "Drivers"
- Select "Node.js 5.x"
- Copy the full connection string
- Look for: `mongodb+srv://foodiehub:foodiehub2026@cluster0.xxxxx.mongodb.net`

### 6. Update .env File
Edit `server/.env`:
```
MONGODB_URI=mongodb+srv://foodiehub:foodiehub2026@cluster0.YOUR_CLUSTER_ID.mongodb.net/foodiehub?retryWrites=true&w=majority
```

Replace `YOUR_CLUSTER_ID` with your actual cluster ID from the connection string.

---

## 🧪 Test Connection

After updating `.env`:

1. **Stop servers**: Press Ctrl+C in terminal
2. **Restart servers**: `npm run dev`
3. **Check backend**:
   - Should show: "Server running on port 5000"
   - Should show: "Connected to MongoDB successfully" (or similar)

If you see connection errors:
- ✅ Copy the EXACT connection string from MongoDB Atlas
- ✅ Verify username and password are correct
- ✅ Make sure IP is whitelisted
- ✅ Cluster creation is complete (may take 5-10 minutes)

---

## 🌐 Access Application

Once MongoDB is connected:

**Frontend**: http://localhost:3000
- Home page with restaurants
- User registration/login
- Shopping cart
- Order placement

**Backend API**: http://localhost:5000/api
- RESTful endpoints
- Protected routes require JWT token

---

## 📞 Support

For detailed troubleshooting, see:
- `MONGODB_SETUP.md` - Complete setup guide
- `server/.env.setup` - Configuration help
- `QUICK_REFERENCE.md` - API documentation

---

## 💡 Pro Tips

1. **For Development**: Use `0.0.0.0/0` for IP whitelist (easier setup)
2. **For Production**: Always whitelist specific IPs and use strong passwords
3. **Connection Issues**: Check MongoDB Atlas → Network Access first
4. **Reset Password**: MongoDB Atlas → Database Access → Edit User

---

**Status**: ✅ Frontend Ready | ⏳ Backend Waiting for MongoDB | 🔌 Connection String Needed
