import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';

const dataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 3306,
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'alpha',
  database: process.env.DB_DATABASE || 'vulnhat',
  entities: [__dirname + '/entities/*.entity{.ts,.js}'],
  synchronize: true, // This will create tables automatically
});

async function seed() {
  await dataSource.initialize();

  try {
    console.log('🌱 Seeding database...');

    // Create admin user
    const hashedPassword = await bcrypt.hash('DARkalph123A', 10);
    
    await dataSource.query(`
      INSERT IGNORE INTO users (username, email, password, role) 
      VALUES ('admin', 'admin@vulnhat.com', ?, 'superadmin')
    `, [hashedPassword]);

    // Create categories
    await dataSource.query(`
      INSERT IGNORE INTO categories (name, slug, description, color) VALUES 
      ('Web Security', 'web-security', 'Web application security topics', '#3B82F6'),
      ('Network Security', 'network-security', 'Network and infrastructure security', '#10B981'),
      ('Malware Analysis', 'malware-analysis', 'Malware research and analysis', '#F59E0B')
    `);

    // Create tags
    await dataSource.query(`
      INSERT IGNORE INTO tags (name, slug, color) VALUES 
      ('Beginner', 'beginner', '#10B981'),
      ('Intermediate', 'intermediate', '#F59E0B'),
      ('Advanced', 'advanced', '#EF4444'),
      ('CTF', 'ctf', '#8B5CF6')
    `);

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    await dataSource.destroy();
  }
}

seed();