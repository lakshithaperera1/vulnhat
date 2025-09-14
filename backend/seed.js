const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'alpha',
  database: process.env.DB_DATABASE || 'vulnhat'
};

async function seed() {
  try {
    console.log('🌱 Seeding database...');
    
    const connection = await mysql.createConnection(dbConfig);

    // Create users table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        firstName VARCHAR(255),
        lastName VARCHAR(255),
        avatar VARCHAR(500),
        role VARCHAR(50) DEFAULT 'user',
        isActive BOOLEAN DEFAULT true,
        emailVerified BOOLEAN DEFAULT false,
        lastLogin DATETIME,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Create other tables (empty for now)
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS ctf_events (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS workshops (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create admin user
    const hashedPassword = await bcrypt.hash('DARkalph123A', 10);
    
    await connection.execute(`
      INSERT IGNORE INTO users (username, email, password, role) 
      VALUES (?, ?, ?, ?)
    `, ['admin', 'admin@vulnhat.com', hashedPassword, 'superadmin']);

    await connection.end();

    console.log('✅ Database seeded successfully!');
    console.log('📧 Admin credentials:');
    console.log('   Email: admin@vulnhat.com');
    console.log('   Password: DARkalph123A');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  }
}

seed();