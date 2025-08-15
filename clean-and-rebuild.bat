@echo off
echo Cleaning React Native project...

echo Cleaning node_modules...
if exist node_modules rmdir /s /q node_modules

echo Cleaning Android build...
cd android
if exist app\build rmdir /s /q app\build
if exist .gradle rmdir /s /q .gradle
cd ..

echo Installing dependencies...
npm install

echo Cleaning Metro cache...
npx react-native start --reset-cache

echo.
echo Project cleaned! Now run: npx react-native run-android
pause

