# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud - Recommended for Quick Start)

### 1. Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Sign up for a free account
3. Create a new cluster (free tier is sufficient)

### 2. Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<username>`, `<password>`, and `<dbname>` with your values

### 3. Update Environment
1. Open `backend/.env`
2. Replace the MONGO_URI with your Atlas connection string:
```
MONGO_URI=mongodb+srv://yourusername:yourpassword@your-cluster.mongodb.net/ourvote?retryWrites=true&w=majority
```

## Option 2: Local MongoDB Installation

### Windows
1. Download MongoDB Community Server from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Run the installer
3. Start MongoDB service:
```cmd
net start MongoDB
```

### macOS
```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux (Ubuntu/Debian)
```bash
# Install MongoDB
sudo apt update
sudo apt install mongodb

# Start MongoDB service
sudo systemctl start mongod
sudo systemctl enable mongod
```

## Testing the Connection

After setting up MongoDB (either option), test the connection:

```bash
# Start the backend
cd backend
npm run dev

# In another terminal, test the health endpoint
curl http://localhost:5000/health
```

You should see a response like:
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "database": "connected"
}
```

## Troubleshooting

### MongoDB Atlas Issues
- Make sure your IP address is whitelisted in Atlas
- Check that username and password are correct
- Ensure the cluster is running

### Local MongoDB Issues
- Check if MongoDB service is running
- Verify the connection string format
- Check firewall settings

### Connection Errors
- Make sure the MONGO_URI in `.env` is correct
- Check that the database name is specified
- Verify network connectivity 