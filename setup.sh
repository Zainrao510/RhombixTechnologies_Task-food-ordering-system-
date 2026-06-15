#!/bin/bash

# FoodieHub Setup Script

echo "🍔 FoodieHub - Online Food Ordering System"
echo "==========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
  echo "❌ Node.js is not installed. Please install Node.js first."
  exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Setup Server
echo "📦 Setting up Backend..."
cd server
npm install
echo "✅ Backend dependencies installed"
echo ""

# Setup Client
echo "📦 Setting up Frontend..."
cd ../client
npm install
echo "✅ Frontend dependencies installed"
echo ""

cd ..

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update server/.env with your MongoDB URI and other credentials"
echo "2. Update client/.env with your API URL"
echo "3. Run: npm run dev-server (in one terminal)"
echo "4. Run: npm run dev-client (in another terminal)"
echo ""
echo "Happy coding! 🚀"
