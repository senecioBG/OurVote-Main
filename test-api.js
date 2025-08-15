const axios = require('axios');

const API_BASE = 'http://localhost:5000';

async function testAPI() {
  console.log('🧪 Testing OurVote API...\n');

  try {
    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthResponse = await axios.get(`${API_BASE}/health`);
    console.log('✅ Health check passed:', healthResponse.data);

    // Test root endpoint
    console.log('\n2. Testing root endpoint...');
    const rootResponse = await axios.get(`${API_BASE}/`);
    console.log('✅ Root endpoint working:', rootResponse.data.message);

    // Test user registration
    console.log('\n3. Testing user registration...');
    const testUser = {
      name: 'Test User',
      email: `test${Date.now()}@example.com`,
      password: 'testpassword123'
    };
    
    const registerResponse = await axios.post(`${API_BASE}/api/auth/register`, testUser);
    console.log('✅ User registered successfully:', registerResponse.data.user.name);

    // Test user login
    console.log('\n4. Testing user login...');
    const loginResponse = await axios.post(`${API_BASE}/api/auth/login`, {
      email: testUser.email,
      password: testUser.password
    });
    console.log('✅ User logged in successfully:', loginResponse.data.user.name);

    const token = loginResponse.data.token;

    // Test getting elections
    console.log('\n5. Testing get elections...');
    const electionsResponse = await axios.get(`${API_BASE}/api/elections`);
    console.log('✅ Elections endpoint working:', electionsResponse.data.length, 'elections found');

    // Test creating an election
    console.log('\n6. Testing create election...');
    const newElection = {
      name: 'Test Election',
      location: {
        type: 'Point',
        coordinates: [-74.006, 40.7128] // New York coordinates
      },
      date: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
      description: 'A test election for API testing'
    };

    const createResponse = await axios.post(`${API_BASE}/api/elections`, newElection, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Election created successfully:', createResponse.data.name);

    console.log('\n🎉 All API tests passed! The backend is working correctly.');
    console.log('\n📱 You can now start the frontend:');
    console.log('   cd frontend && npx react-native start');

  } catch (error) {
    console.error('❌ API test failed:', error.response?.data || error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure MongoDB is running');
    console.log('2. Check that the backend is started: cd backend && npm run dev');
    console.log('3. Verify the .env file is configured correctly');
    console.log('4. Check the MongoDB connection string');
  }
}

// Check if axios is available
try {
  require('axios');
  testAPI();
} catch (error) {
  console.log('📦 Installing axios for testing...');
  const { execSync } = require('child_process');
  try {
    execSync('npm install axios', { stdio: 'inherit' });
    console.log('✅ Axios installed. Running tests...\n');
    testAPI();
  } catch (installError) {
    console.error('❌ Failed to install axios:', installError.message);
  }
} 