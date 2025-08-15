# OurVote - Voting Application

A React Native voting application with Node.js backend and MongoDB database.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or cloud)
- React Native development environment
- Android Studio / Xcode (for mobile development)

### 1. Clone and Setup
```bash
git clone <your-repo-url>
cd Our-Vote-Main-App
```

### 2. Run Setup Script
```bash
npm run setup
```

This will:
- Create the `.env` file with default configuration
- Install all dependencies for backend and frontend
- Set up the basic configuration

### 3. Start MongoDB
Make sure MongoDB is running on your system:

**Windows:**
```bash
# Start MongoDB service
net start MongoDB
```

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

### 4. Start the Backend
```bash
npm run backend
```

The backend will start on `http://localhost:5000`

### 5. Start the Frontend
In a new terminal:
```bash
npm run frontend
```

### 6. Run the Mobile App
In another terminal:
```bash
# For Android
npm run android

# For iOS
npm run ios
```

## 📱 Application Features

- **User Authentication**: Register and login with JWT tokens
- **Election Management**: Create and manage voting events
- **Location-based Elections**: Find elections near your location
- **Real-time Updates**: Get live updates on election status
- **Mobile-first Design**: Optimized for mobile devices

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the `backend` directory:

```bash
# Database Configuration
MONGO_URI=mongodb://localhost:27017/ourvote

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

### API Endpoints

- `GET /health` - Health check
- `GET /` - API information
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/elections` - Get all elections
- `POST /api/elections` - Create new election
- `POST /api/elections/:id/register` - Register for election
- `POST /api/elections/:id/unregister` - Unregister from election
- `GET /api/elections/nearby` - Get nearby elections

## 🏗️ Project Structure

```
Our-Vote-Main-App/
├── backend/                 # Node.js/Express backend
│   ├── src/
│   │   ├── controllers/     # API controllers
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Auth middleware
│   │   ├── app.js          # Main server file
│   │   └── db.js           # Database connection
│   ├── package.json
│   └── env.template        # Environment template
├── frontend/               # React Native app
│   ├── src/
│   │   ├── screens/        # App screens
│   │   ├── components/     # Reusable components
│   │   ├── config.js       # Configuration
│   │   └── App.js          # Main app file
│   ├── android/            # Android specific files
│   └── ios/                # iOS specific files
├── setup.js               # Setup script
└── package.json           # Main package.json
```

## 🛠️ Development

### Available Scripts

- `npm run setup` - Run the setup script
- `npm run backend` - Start backend in development mode
- `npm run backend:start` - Start backend in production mode
- `npm run frontend` - Start React Native Metro bundler
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run install:all` - Install all dependencies

### Adding New Features

1. **Backend**: Add new models, controllers, and routes
2. **Frontend**: Add new screens and components
3. **Database**: MongoDB schemas are automatically handled

### Testing the API

You can test the API endpoints using tools like Postman or curl:

```bash
# Health check
curl http://localhost:5000/health

# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

## 🔒 Security

- JWT-based authentication
- Password hashing with bcrypt
- CORS configuration
- Input validation
- Error handling

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Make sure MongoDB is running
   - Check the MONGO_URI in your .env file

2. **Port Already in Use**
   - Change the PORT in your .env file
   - Kill the process using the port

3. **React Native Build Issues**
   - Clear cache: `npx react-native start --reset-cache`
   - Clean and rebuild: `cd android && ./gradlew clean`

4. **Dependencies Issues**
   - Delete node_modules and package-lock.json
   - Run `npm install` again

### Getting Help

- Check the console logs for error messages
- Verify all environment variables are set correctly
- Ensure MongoDB is running and accessible
- Check that all dependencies are installed

## 📊 Monitoring

- Health check endpoint: `http://localhost:5000/health`
- Database connection status in health check
- Console logs for debugging

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

**Happy Voting! 🗳️** 