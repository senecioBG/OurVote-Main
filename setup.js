#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up OurVote Application...\n');

// Check if .env file exists in backend
const envPath = path.join(__dirname, 'backend', '.env');
const envTemplatePath = path.join(__dirname, 'backend', 'env.template');

if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env file from template...');
  if (fs.existsSync(envTemplatePath)) {
    fs.copyFileSync(envTemplatePath, envPath);
    console.log('✅ .env file created successfully!');
  } else {
    console.log('❌ env.template not found. Creating basic .env file...');
    const envContent = `# Database Configuration
MONGO_URI=mongodb://localhost:27017/ourvote

# JWT Configuration
JWT_SECRET=ourvote_super_secret_jwt_key_2024

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
`;
    fs.writeFileSync(envPath, envContent);
    console.log('✅ .env file created successfully!');
  }
} else {
  console.log('✅ .env file already exists');
}

// Install backend dependencies
console.log('\n📦 Installing backend dependencies...');
try {
  execSync('npm install', { cwd: path.join(__dirname, 'backend'), stdio: 'inherit' });
  console.log('✅ Backend dependencies installed successfully!');
} catch (error) {
  console.log('❌ Failed to install backend dependencies');
  process.exit(1);
}

// Install frontend dependencies
console.log('\n📦 Installing frontend dependencies...');
try {
  execSync('npm install', { cwd: path.join(__dirname, 'frontend'), stdio: 'inherit' });
  console.log('✅ Frontend dependencies installed successfully!');
} catch (error) {
  console.log('❌ Failed to install frontend dependencies');
  process.exit(1);
}

console.log('\n🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Start MongoDB (if not already running):');
console.log('   - Windows: Start MongoDB service');
console.log('   - macOS: brew services start mongodb-community');
console.log('   - Linux: sudo systemctl start mongod');
console.log('\n2. Start the backend:');
console.log('   cd backend && npm run dev');
console.log('\n3. Start the frontend:');
console.log('   cd frontend && npx react-native start');
console.log('\n4. Run the app:');
console.log('   npx react-native run-android  # or run-ios');
console.log('\n🔗 API will be available at: http://localhost:5000');
console.log('🔗 Health check: http://localhost:5000/health'); 