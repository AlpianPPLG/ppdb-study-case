// Test database connection
const mysql = require('mysql2/promise');
require('dotenv').config({ path: '.env.local' });

async function testConnection() {
  console.log('Testing database connection...\n');
  console.log('Configuration:');
  console.log('- Host:', process.env.DB_HOST || 'localhost');
  console.log('- User:', process.env.DB_USER || 'root');
  console.log('- Database:', process.env.DB_NAME || 'ppdb_online_db');
  console.log('- Password:', process.env.DB_PASSWORD ? '***' : '(empty)');
  console.log('');

  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'ppdb_online_db',
    });

    console.log('✅ Database connection successful!');
    
    // Test query
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM users');
    console.log(`✅ Found ${rows[0].count} users in database`);
    
    // Show tables
    const [tables] = await connection.execute('SHOW TABLES');
    console.log('\n📋 Available tables:');
    tables.forEach(table => {
      console.log(`   - ${Object.values(table)[0]}`);
    });

    await connection.end();
    console.log('\n✅ Test completed successfully!');
  } catch (error) {
    console.error('❌ Database connection failed!');
    console.error('Error:', error.message);
    console.error('\nPlease check:');
    console.error('1. MySQL server is running');
    console.error('2. Database credentials in .env.local are correct');
    console.error('3. Database "ppdb_online_db" exists');
    console.error('4. User has proper permissions');
    process.exit(1);
  }
}

testConnection();
