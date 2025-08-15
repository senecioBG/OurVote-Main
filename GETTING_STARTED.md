# Getting Started - OurVote App

## 🎯 Quick Start (5 minutes)

### Step 1: Setup the Project
```bash
# Run the setup script (already done)
npm run setup
```

### Step 2: Set Up Database (Choose One Option)

#### Option A: MongoDB Atlas (Recommended - No Installation Required)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account and cluster
3. Get your connection string
4. Update `backend/.env`:
```
MONGO_URI=mongodb+srv://yourusername:yourpassword@your-cluster.mongodb.net/ourvote?retryWrites=true&w=majority
```

#### Option B: Local MongoDB
1. Install MongoDB from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Start MongoDB service
3. Keep the default connection string in `backend/.env`

### Step 3: Start the Backend
```bash
npm run backend
```

### Step 4: Test the API
```bash
npm run test-api
```

### Step 5: Start the Frontend
```bash
npm run frontend
```

### Step 6: Run the Mobile App
```bash
# For Android
npm run android

# For iOS
npm run ios
```

## 🔧 Detailed Setup

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- React Native development environment
- Android Studio / Xcode

### Project Structure
```
Our-Vote-Main-App/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── controllers/     # API logic
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Authentication
│   │   ├── app.js          # Server entry point
│   │   └── db.js           # Database connection
│   ├── package.json
│   └── .env                # Environment variables
├── frontend/               # React Native app
│   ├── src/
│   │   ├── screens/        # App screens
│   │   ├── components/     # UI components
│   │   ├── config.js       # API configuration
│   │   └── App.js          # App entry point
│   ├── android/            # Android files
│   └── ios/                # iOS files
├── setup.js               # Setup automation
├── test-api.js            # API testing
└── package.json           # Main scripts
```

## 📱 Features

### Backend API
- ✅ User authentication (register/login)
- ✅ JWT token-based security
- ✅ Election management (create/read/update)
- ✅ Location-based election search
- ✅ User registration for elections
- ✅ Health check endpoint
- ✅ CORS configuration
- ✅ Error handling

### Frontend App
- ✅ React Native mobile app
- ✅ Navigation between screens
- ✅ Mapbox integration for maps
- ✅ API integration
- ✅ User interface components

### Database
- ✅ MongoDB with Mongoose
- ✅ User and Election models
- ✅ Geospatial indexing
- ✅ Relationship management

## 🧪 Testing

### Test the Backend
```bash
# Start the backend
npm run backend

# In another terminal, test the API
npm run test-api
```

Expected output:
```
🧪 Testing OurVote API...

1. Testing health endpoint...
✅ Health check passed: { status: 'OK', database: 'connected' }

2. Testing root endpoint...
✅ Root endpoint working: OurVote API is running!

3. Testing user registration...
✅ User registered successfully: Test User

4. Testing user login...
✅ User logged in successfully: Test User

5. Testing get elections...
✅ Elections endpoint working: 0 elections found

6. Testing create election...
✅ Election created successfully: Test Election

🎉 All API tests passed! The backend is working correctly.
```

### Manual API Testing
```bash
# Health check
curl http://localhost:5000/health

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

## 🚀 Available Scripts

- `npm run setup` - Initial project setup
- `npm run test-api` - Test the backend API
- `npm run backend` - Start backend in development mode
- `npm run backend:start` - Start backend in production mode
- `npm run frontend` - Start React Native Metro bundler
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Input validation
- Error handling
- Secure environment variables

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Check if MongoDB is running
   - Verify connection string in `.env`
   - For Atlas: Check IP whitelist and credentials

2. **Port Already in Use**
   - Change PORT in `.env` file
   - Kill process using the port

3. **React Native Issues**
   - Clear cache: `npx react-native start --reset-cache`
   - Clean build: `cd android && ./gradlew clean`

4. **Dependencies Issues**
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

### Getting Help

- Check console logs for error messages
- Verify environment variables
- Test API endpoints manually
- Check MongoDB connection status

## 📊 Monitoring

- Health endpoint: `http://localhost:5000/health`
- API documentation: `http://localhost:5000/`
- Database status in health check
- Console logs for debugging

## 🎉 Success!

Once you see the test results and can access the health endpoint, your OurVote app is fully functional!

- ✅ Backend API running
- ✅ Database connected
- ✅ Authentication working
- ✅ Election management working
- ✅ Frontend ready to run

**Next steps:**
1. Start the frontend: `npm run frontend`
2. Run on device: `npm run android` or `npm run ios`
3. Begin developing new features!

---

**Happy Voting! 🗳️** 