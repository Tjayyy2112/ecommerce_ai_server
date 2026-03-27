const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

console.log('🔍 Testing MongoDB Atlas Connection (Advanced)\n');

// Try multiple connection approaches
async function testConnections() {
  const uri = process.env.MONGO_URI;
  
  console.log('Testing with URI:', uri.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@'), '\n');
  
  // Test 1: Direct connection without options
  console.log('Test 1: Basic connection...');
  try {
    await mongoose.connect(uri.split('?')[0], {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });
    console.log('✅ BASIC CONNECTION SUCCESSFUL!');
    console.log('Database:', mongoose.connection.db.databaseName);
    await mongoose.connection.close();
    return true;
  } catch (err) {
    console.log('❌ Basic connection failed:', err.code || err.message);
  }
  
  // Test 2: With srv lookup
  console.log('\nTest 2: With DNS resolution...');
  try {
    const dns = require('dns');
    const hosts = uri.match(/@([^/]+)/)[1];
    console.log('Cluster host:', hosts);
    
    await new Promise((resolve, reject) => {
      dns.resolveSrv(`_mongodb._tcp.${hosts}`, (err, addresses) => {
        if (err) reject(err);
        else {
          console.log('✅ SRV Records found:', addresses.length);
          resolve(addresses);
        }
      });
    });
  } catch (err) {
    console.log('❌ DNS SRV lookup failed:', err.code || err.message);
    console.log('\n💡 This indicates network/firewall blocking MongoDB Atlas DNS');
  }
  
  return false;
}

testConnections().then(success => {
  if (success) {
    console.log('\n✨ MongoDB Atlas is accessible!');
    process.exit(0);
  } else {
    console.log('\n❌ Cannot connect to MongoDB Atlas');
    console.log('\n📋 Recommended Solutions:');
    console.log('   1. Check if you\'re on a restricted network (college/corporate)');
    console.log('   2. Try mobile hotspot or different WiFi');
    console.log('   3. Temporarily disable firewall/antivirus');
    console.log('   4. Use local MongoDB instead (see ALTERNATIVE_SETUP.md)');
    process.exit(1);
  }
});
