# MongoDB Atlas Setup for FoodieHub

## Current Status

✅ **Frontend**: Running on http://localhost:3000  
✅ **Backend**: Running on http://localhost:5000 (but database not connected)  
❌ **Database**: Needs configuration  

```
Error: querySrv ENOTFOUND _mongodb._tcp.cluster.mongodb.net
Reason: MongoDB connection string in .env is not valid
Solution: Follow steps below to get your real MongoDB credentials
```

---

## 📋 STEP-BY-STEP SETUP

### Step 1️⃣: Create MongoDB Atlas Account (1 minute)

**URL**: https://www.mongodb.com/cloud/atlas/register

Choose any signup method:
- ✅ Sign up with Google (Fastest)
- ✅ Sign up with GitHub
- ✅ Email and password

No credit card required for free tier!

---

### Step 2️⃣: Create Free Cluster (2 minutes)

After logging in:

1. Click **"Create a Deployment"**
2. Select **"Shared"** (Free M0 tier)
3. Choose cloud provider: AWS/Azure/GCP (any is fine)
4. Choose region closest to you
5. Click **"Create Deployment"**
6. **Wait 5-10 minutes** for cluster to be created

---

### Step 3️⃣: Create Database User (1 minute)

Left sidebar → **Security** → **Database Access**

1. Click **"Add New Database User"**
2. Enter:
   - **Username**: `foodiehub`
   - **Password**: `foodiehub2026`
3. Select **"Built-in Role"** → **"Atlas admin"**
4. Click **"Add User"**

---

### Step 4️⃣: Whitelist Your IP (1 minute)

Left sidebar → **Security** → **Network Access**

1. Click **"Add IP Address"**
2. Choose one:
   - **Option A** (Recommended): Click **"Add Current IP Address"**
   - **Option B** (Development only): Click **"Allow Access from Anywhere"** (0.0.0.0/0)
3. Click **"Confirm"**

---

### Step 5️⃣: Get Connection String (2 minutes)

Left sidebar → **Deployment** → **Database**

1. Click **"Connect"**
2. Choose **"Drivers"**
3. Select **"Node.js"** and version **"5.x"**
4. **Copy the connection string** - it looks like:

```
mongodb+srv://foodiehub:foodiehub2026@cluster0.a1b2c3d4.mongodb.net/foodiehub?retryWrites=true&w=majority
```

**Keep this open** - you'll need it in the next step!

---

### Step 6️⃣: Update .env File (1 minute)

Edit file: `server/.env`

Replace this line:
```
MONGODB_URI=mongodb+srv://username:password@cluster-name.mongodb.net/foodiehub?retryWrites=true&w=majority
```

With your connection string from Step 5. Example:
```
MONGODB_URI=mongodb+srv://foodiehub:foodiehub2026@cluster0.a1b2c3d4.mongodb.net/foodiehub?retryWrites=true&w=majority
```

✅ Save the file!

---

### Step 7️⃣: Restart Backend (1 minute)

In your terminal:

1. Stop current servers: Press **Ctrl + C**
2. Restart servers:
   ```bash
   npm run dev
   ```

---

### Step 8️⃣: Verify Connection ✅

Look for in terminal output:
```
[0] Server running on port 5000
[0] Connected to MongoDB successfully
[1] VITE v4.5.14 ready in 1234 ms
[1] ➜  Local:   http://localhost:3000/
```

If you see "Connected to MongoDB successfully" → **You're done! 🎉**

---

## 🆘 Troubleshooting

### ❌ Error: "querySrv ENOTFOUND _mongodb._tcp..."

**Cause**: Connection string is invalid  
**Solution**: 
- Copy connection string directly from MongoDB Atlas
- Make sure you replaced placeholder values
- Check username and password match your database user

### ❌ Error: "MongoServerError: authentication failed"

**Cause**: Username or password is wrong  
**Solution**:
- Go to MongoDB Atlas → Database Access
- Verify your username and password match the connection string
- If wrong, edit the user or create a new one

### ❌ Error: "MongoServerError: IP not whitelisted"

**Cause**: Your computer's IP is not in the whitelist  
**Solution**:
- Go to MongoDB Atlas → Network Access
- Add your IP address OR use 0.0.0.0/0 (for development)
- Wait 1-2 minutes for the rule to apply

### ❌ Error: "Cluster is not yet available"

**Cause**: Cluster is still being created  
**Solution**: Wait 5-10 minutes, then try again

### ❌ Still getting errors?

1. **Check the exact error message**
2. **Copy entire connection string again** (carefully!)
3. **Verify .env file is saved**
4. **Restart terminal completely** (close and reopen)
5. **Check MongoDB Atlas status** - cluster might be paused

---

## ✨ Once Connected

The application will:

- ✅ Create database collections automatically (Mongoose handles this)
- ✅ Allow user registration and login
- ✅ Store restaurants and food items
- ✅ Process orders and maintain cart
- ✅ Track user profiles and history

---

## 📱 Quick Links

- **MongoDB Atlas**: https://cloud.mongodb.com/
- **Node.js Docs**: https://nodejs.org/docs/
- **Express Docs**: https://expressjs.com/
- **Mongoose Docs**: https://mongoosejs.com/

---

## 🎯 Next Steps After Setup

1. **Register a user**: http://localhost:3000/register
2. **Add restaurants** (admin): Dashboard → Add Restaurant
3. **Add menu items**: Dashboard → Add Food
4. **Place order**: Browse restaurants → Add to cart → Checkout
5. **View orders**: Orders page

---

**Total Setup Time**: ~15 minutes (mostly waiting for cluster creation)  
**Difficulty Level**: ⭐ Easy - Just follow the steps!

Good luck! 🍔
