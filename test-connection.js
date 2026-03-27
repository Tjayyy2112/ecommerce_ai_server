const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

console.log('🔍 Testing MongoDB Atlas Connection...\n');
console.log('Connection String:', process.env.MONGO_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('\n✅ MongoDB Atlas connected successfully!');
    console.log('📊 Database Name:', mongoose.connection.db.databaseName);
    console.log('🌐 Host:', mongoose.connection.client.s.options.hosts[0].host);
    
    // Test collection access
    const db = mongoose.connection.db;
    console.log('\n📁 Testing database operations...');
    
    // List collections
    db.listCollections().toArray()
      .then(collections => {
        console.log('📋 Existing collections:', collections.map(c => c.name).join(', ') || 'None (empty database)');
        console.log('\n✨ MongoDB Atlas is ready to use!');
        mongoose.connection.close();
        process.exit(0);
      })
      .catch(err => {
        console.error('❌ Error listing collections:', err.message);
        mongoose.connection.close();
        process.exit(1);
      });
  })
  .catch(err => {
    console.error('\n❌ Connection failed!');
    console.error('Error:', err.message);
    console.error('\n💡 Tips:');
    console.error('   1. Check if your IP address is whitelisted in MongoDB Atlas');
    console.error('   2. Verify username and password are correct');
    console.error('   3. Ensure the cluster is running');
    process.exit(1);
  });
