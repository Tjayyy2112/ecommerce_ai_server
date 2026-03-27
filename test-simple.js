const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

console.log('🔍 Testing MongoDB Atlas Connection...\n');

// Simplified connection without options
const simpleUri = process.env.MONGO_URI.split('?')[0];
console.log('Basic URI:', simpleUri.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@'));

mongoose.connect(simpleUri, {
  serverSelectionTimeoutMS: 5000
})
.then(() => {
  console.log('\n✅ Basic connection successful!');
  console.log('📊 Database:', mongoose.connection.db.databaseName);
  mongoose.connection.close();
  
  // Now test with full URI
  console.log('\n🔄 Testing with full connection string...');
  return mongoose.connect(process.env.MONGO_URI);
})
.then(() => {
  console.log('✅ Full connection string works perfectly!');
  mongoose.connection.close();
  console.log('\n✨ MongoDB Atlas is fully connected and ready!');
  process.exit(0);
})
.catch(err => {
  console.error('\n❌ Connection failed!');
  console.error('Error Code:', err.code);
  console.error('Error Message:', err.message);
  console.error('\n💡 Troubleshooting Steps:');
  console.error('   1. Go to MongoDB Atlas → Network Access');
  console.error('   2. Click "Add IP Address"');
  console.error('   3. Add "0.0.0.0/0" (Allow from anywhere) for testing');
  console.error('   4. Wait 2-3 minutes for changes to apply');
  console.error('   5. Try again!');
  mongoose.connection.close();
  process.exit(1);
});
