# OurVote Development Guide

## 🎯 Project Overview

**OurVote** is a React Native mobile application with Mapbox integration for location-based voting events.

### Tech Stack
- **Frontend**: React Native 0.72.0 + Mapbox SDK
- **Backend**: Node.js + Express + MongoDB
- **Navigation**: React Navigation v6
- **Maps**: Mapbox GL Native v10.1.39

## 📁 Project Structure

```
Ourvote/
└── Our-Vote-Main-App/          ← Main project directory
    ├── 📱 Frontend (React Native)
    │   ├── src/                 ✅ Source code
    │   │   ├── App.js           ✅ Main app component
    │   │   ├── config.js        ✅ Configuration
    │   │   ├── components/      ✅ Reusable components
    │   │   ├── screens/         ✅ UI screens
    │   │   └── services/        ✅ API integration
    │   ├── index.js             ✅ Entry point
    │   ├── package.json         ✅ Dependencies
    │   └── metro.config.js      ✅ Metro bundler
    │
    ├── 🤖 Android Configuration
    │   └── android/             ✅ Complete Android setup
    │
    ├── 🔧 Backend (Node.js API)
    │   └── backend/             ✅ Express server
    │
    └── 📚 Documentation
        ├── README.md            ✅ Project overview
        ├── GETTING_STARTED.md   ✅ Setup instructions
        └── MONGODB_SETUP.md     ✅ Database setup
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Java 17 (for Android development)
- Android Studio (recommended)

### Installation

1. **Navigate to project directory**:
   ```bash
   cd Our-Vote-Main-App
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start Metro bundler**:
   ```bash
   npm start
   ```

4. **Run on Android** (in another terminal):
   ```bash
   npm run android
   ```

## 🔧 Development Setup

### Option 1: Android Studio (Recommended)

1. **Download Android Studio**: https://developer.android.com/studio
2. **Open project**: `Our-Vote-Main-App/android/` in Android Studio
3. **Let Android Studio handle setup**:
   - Downloads correct JDK automatically
   - Sets up Android SDK
   - Creates emulator
   - Builds and runs app

### Option 2: Manual Java Setup

1. **Install Java 17**: https://adoptium.net/temurin/releases/
2. **Set JAVA_HOME** environment variable
3. **Test build**:
   ```bash
   cd android
   ./gradlew clean
   ```

## 📱 Features

### ✅ Implemented
- User authentication (Login/Register)
- Interactive map with Mapbox
- Location-based event discovery
- Event search and details
- Navigation between screens
- API integration with backend

### 🎨 UI Components
- Bottom tab navigation
- Stack navigation for modals
- Map with location services
- Event markers and details
- Search interface

## 🔗 Integration Points

### Frontend ↔ Backend
- API calls through `src/services/api.js`
- Authentication endpoints
- Event management
- Location-based queries

### Frontend ↔ Mapbox
- Map display and interaction
- Location permissions
- Event markers on map
- Real-time location tracking

## 🛠️ Development Commands

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Start backend server
npm run backend

# Test API
npm run test-api
```

## 🚨 Troubleshooting

### Java Version Issues
- **Problem**: Java 21 incompatible with React Native 0.72.0
- **Solution**: Install Java 17 or use Android Studio

### Android SDK Issues
- **Problem**: ADB/emulator not found
- **Solution**: Install Android Studio and set up SDK

### Build Issues
- **Problem**: Gradle build failures
- **Solution**: Clear cache and restart
  ```bash
  cd android
  ./gradlew clean
  ```

## 🎯 Next Steps

1. **Complete setup**: Install Android Studio or Java 17
2. **Test app**: Verify all features work
3. **Connect backend**: Set up MongoDB and start backend
4. **Start development**: Add new features and improvements

## 📞 Support

If you encounter issues:
1. Check Java version: `java -version`
2. Verify Android SDK setup
3. Clear Gradle cache if needed
4. Use Android Studio for easiest setup

---

**Your React Native + Mapbox app is ready for development!** 🚀

