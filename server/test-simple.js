// Quick test to see if routes are loaded
require('dotenv').config();
const axios = require('axios');

async function test() {
  try {
    console.log('Testing health endpoint...');
    const health = await axios.get('http://localhost:5000/api/health');
    console.log('✅ Health works:', health.status);

    console.log('\nTesting /api/jobs endpoint...');
    const jobs = await axios.get('http://localhost:5000/api/jobs');
    console.log('✅ Jobs works:', jobs.status);
  } catch (err) {
    console.error('❌ Error:', err.response?.status || err.message);
    if (err.response?.status === 404) {
      console.log('  → The /api/jobs route is not mounted');
    }
  }
}

test();
