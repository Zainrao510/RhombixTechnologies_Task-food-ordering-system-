@echo off
REM Quick MongoDB Atlas Setup Helper for FoodieHub
REM This script opens MongoDB Atlas and provides setup instructions

echo.
echo ============================================
echo FoodieHub MongoDB Setup Helper
echo ============================================
echo.
echo Your application is ready, but needs MongoDB configured.
echo.
echo QUICK SETUP (5 minutes):
echo.
echo 1. Open MongoDB Atlas: https://www.mongodb.com/cloud/atlas/register
echo.
echo 2. Sign up with Google or GitHub (fastest method)
echo.
echo 3. Create a FREE M0 Cluster
echo.
echo 4. Add Database User:
echo    - Username: foodiehub
echo    - Password: foodiehub2026
echo.
echo 5. Whitelist Your IP:
echo    - Click "Add My Current IP Address"
echo    - Or use "0.0.0.0/0" for development
echo.
echo 6. Get Connection String:
echo    - Click "Connect"
echo    - Choose "Drivers" and Node.js
echo    - Copy the connection string
echo.
echo 7. Update server/.env:
echo    - Replace MONGODB_URI with your connection string
echo    - Keep username and password as you set them
echo.
echo 8. Restart backend:
echo    - Servers will automatically reconnect
echo.
echo For detailed instructions, see: MONGODB_SETUP.md
echo.
pause
