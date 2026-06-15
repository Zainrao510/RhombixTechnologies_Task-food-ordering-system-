# MongoDB Atlas Setup Guide

## Quick Setup (5 minutes)

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up with Google, GitHub, or email
3. Create a free account (M0 Sandbox tier - no credit card required)

### Step 2: Create a Cluster
1. Click "Create a Deployment"
2. Select "Shared" (Free tier)
3. Choose cloud provider and region (default is fine)
4. Click "Create"
5. Wait 5-10 minutes for cluster to be ready

### Step 3: Create Database User
1. In left sidebar, go to "Security" → "Database Access"
2. Click "Add New Database User"
3. Enter username: `foodiehub`
4. Enter password: `foodiehub2026` (or your own)
5. Select "Built-in Role" → "Atlas admin"
6. Click "Add User"

### Step 4: Whitelist Your IP
1. Go to "Security" → "Network Access"
2. Click "Add IP Address"
3. Click "Add Current IP Address"
4. Or select "Allow Access from Anywhere" (0.0.0.0/0) for development
5. Click "Confirm"

### Step 5: Get Connection String
1. Go to "Deployment" → "Database"
2. Click "Connect"
3. Select "Drivers"
4. Choose "Node.js" and version "5.x"
5. Copy the connection string
6. It will look like: `mongodb+srv://foodiehub:foodiehub2026@cluster0.xxxxx.mongodb.net/foodiehub?retryWrites=true&w=majority`

### Step 6: Update .env File
Replace the MONGODB_URI in `server/.env` with your connection string:

```
MONGODB_URI=mongodb+srv://foodiehub:foodiehub2026@YOUR_CLUSTER_NAME.mongodb.net/foodiehub?retryWrites=true&w=majority
```

### Step 7: Restart Backend
From the root directory:
```bash
npm run dev
```

The backend should now connect successfully!

## Troubleshooting

### "IP not whitelisted" Error
- Go to Security → Network Access
- Add your current IP address or allow 0.0.0.0/0

### "Authentication failed" Error
- Check username and password in connection string match database user
- Verify password doesn't have special characters (if it does, URL-encode them)

### "Cluster not found" Error
- Ensure cluster name in connection string matches your cluster name in MongoDB Atlas
- Cluster is still being created - wait 5-10 minutes

## Environment Variables (.env)

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=your_secret_key_here
PORT=5000
CLOUDINARY_NAME=optional_for_image_upload
CLOUDINARY_API_KEY=optional_for_image_upload
CLOUDINARY_API_SECRET=optional_for_image_upload
```

## Testing Connection

Once configured, start the backend:
```bash
cd server
npm run dev
```

You should see:
```
Server running on port 5000
Connected to MongoDB successfully
```

If you see connection errors, check your `.env` file and MongoDB Atlas settings.
