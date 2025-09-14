import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialMigration1700000000000 implements MigrationInterface {
  name = 'InitialMigration1700000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create users table
    await queryRunner.query(`
      CREATE TABLE \`users\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`username\` varchar(255) NOT NULL,
        \`email\` varchar(255) NOT NULL,
        \`password\` varchar(255) NOT NULL,
        \`role\` enum ('superadmin', 'editor') NOT NULL DEFAULT 'editor',
        \`isActive\` tinyint NOT NULL DEFAULT 1,
        \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        UNIQUE INDEX \`IDX_username\` (\`username\`),
        UNIQUE INDEX \`IDX_email\` (\`email\`),
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB
    `);

    // Create categories table
    await queryRunner.query(`
      CREATE TABLE \`categories\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`name\` varchar(255) NOT NULL,
        \`slug\` varchar(255) NOT NULL,
        \`description\` text,
        \`color\` varchar(7) NOT NULL DEFAULT '#3B82F6',
        \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        UNIQUE INDEX \`IDX_category_name\` (\`name\`),
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB
    `);

    // Create tags table
    await queryRunner.query(`
      CREATE TABLE \`tags\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`name\` varchar(255) NOT NULL,
        \`slug\` varchar(255) NOT NULL,
        \`color\` varchar(7) NOT NULL DEFAULT '#6B7280',
        \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        UNIQUE INDEX \`IDX_tag_name\` (\`name\`),
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB
    `);

    // Create blogs table
    await queryRunner.query(`
      CREATE TABLE \`blogs\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`title\` varchar(255) NOT NULL,
        \`slug\` varchar(255) NOT NULL,
        \`excerpt\` text NOT NULL,
        \`content\` longtext NOT NULL,
        \`featuredImage\` varchar(255),
        \`isPublished\` tinyint NOT NULL DEFAULT 0,
        \`isFeatured\` tinyint NOT NULL DEFAULT 0,
        \`views\` int NOT NULL DEFAULT 0,
        \`seoMeta\` json,
        \`publishedAt\` datetime,
        \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        \`categoryId\` int,
        \`authorId\` int,
        UNIQUE INDEX \`IDX_blog_slug\` (\`slug\`),
        INDEX \`IDX_blog_published\` (\`isPublished\`),
        INDEX \`IDX_blog_featured\` (\`isFeatured\`),
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB
    `);

    // Create ctf_events table
    await queryRunner.query(`
      CREATE TABLE \`ctf_events\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`title\` varchar(255) NOT NULL,
        \`slug\` varchar(255) NOT NULL,
        \`description\` text NOT NULL,
        \`content\` longtext NOT NULL,
        \`featuredImage\` varchar(255),
        \`status\` enum ('upcoming', 'live', 'ended') NOT NULL DEFAULT 'upcoming',
        \`startDate\` datetime NOT NULL,
        \`endDate\` datetime NOT NULL,
        \`registrationLink\` varchar(255),
        \`prizePool\` varchar(255),
        \`rules\` json,
        \`maxParticipants\` int NOT NULL DEFAULT 0,
        \`currentParticipants\` int NOT NULL DEFAULT 0,
        \`isPublished\` tinyint NOT NULL DEFAULT 0,
        \`isFeatured\` tinyint NOT NULL DEFAULT 0,
        \`seoMeta\` json,
        \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        \`organizerId\` int,
        UNIQUE INDEX \`IDX_ctf_slug\` (\`slug\`),
        INDEX \`IDX_ctf_status\` (\`status\`),
        INDEX \`IDX_ctf_dates\` (\`startDate\`, \`endDate\`),
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB
    `);

    // Create workshops table
    await queryRunner.query(`
      CREATE TABLE \`workshops\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`title\` varchar(255) NOT NULL,
        \`slug\` varchar(255) NOT NULL,
        \`description\` text NOT NULL,
        \`content\` longtext NOT NULL,
        \`featuredImage\` varchar(255),
        \`level\` enum ('beginner', 'intermediate', 'advanced') NOT NULL DEFAULT 'beginner',
        \`type\` enum ('online', 'offline', 'hybrid') NOT NULL DEFAULT 'online',
        \`startDate\` datetime NOT NULL,
        \`endDate\` datetime NOT NULL,
        \`duration\` int NOT NULL DEFAULT 0,
        \`location\` varchar(255),
        \`meetingLink\` varchar(255),
        \`registrationLink\` varchar(255),
        \`maxParticipants\` int NOT NULL DEFAULT 0,
        \`currentParticipants\` int NOT NULL DEFAULT 0,
        \`price\` decimal(10,2) NOT NULL DEFAULT 0.00,
        \`prerequisites\` json,
        \`topics\` json,
        \`isPublished\` tinyint NOT NULL DEFAULT 0,
        \`isFeatured\` tinyint NOT NULL DEFAULT 0,
        \`seoMeta\` json,
        \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        \`categoryId\` int,
        \`instructorId\` int,
        UNIQUE INDEX \`IDX_workshop_slug\` (\`slug\`),
        INDEX \`IDX_workshop_level\` (\`level\`),
        INDEX \`IDX_workshop_type\` (\`type\`),
        INDEX \`IDX_workshop_dates\` (\`startDate\`, \`endDate\`),
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB
    `);

    // Create contacts table
    await queryRunner.query(`
      CREATE TABLE \`contacts\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`name\` varchar(255) NOT NULL,
        \`email\` varchar(255) NOT NULL,
        \`subject\` varchar(255),
        \`message\` text NOT NULL,
        \`status\` enum ('new', 'reviewed', 'responded') NOT NULL DEFAULT 'new',
        \`ipAddress\` varchar(45),
        \`userAgent\` text,
        \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
        INDEX \`IDX_contact_status\` (\`status\`),
        INDEX \`IDX_contact_date\` (\`createdAt\`),
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB
    `);

    // Create junction tables
    await queryRunner.query(`
      CREATE TABLE \`blog_tags\` (
        \`blogId\` int NOT NULL,
        \`tagId\` int NOT NULL,
        INDEX \`IDX_blog_tags_blog\` (\`blogId\`),
        INDEX \`IDX_blog_tags_tag\` (\`tagId\`),
        PRIMARY KEY (\`blogId\`, \`tagId\`)
      ) ENGINE=InnoDB
    `);

    await queryRunner.query(`
      CREATE TABLE \`workshop_tags\` (
        \`workshopId\` int NOT NULL,
        \`tagId\` int NOT NULL,
        INDEX \`IDX_workshop_tags_workshop\` (\`workshopId\`),
        INDEX \`IDX_workshop_tags_tag\` (\`tagId\`),
        PRIMARY KEY (\`workshopId\`, \`tagId\`)
      ) ENGINE=InnoDB
    `);

    await queryRunner.query(`
      CREATE TABLE \`ctf_tags\` (
        \`ctfEventId\` int NOT NULL,
        \`tagId\` int NOT NULL,
        INDEX \`IDX_ctf_tags_ctf\` (\`ctfEventId\`),
        INDEX \`IDX_ctf_tags_tag\` (\`tagId\`),
        PRIMARY KEY (\`ctfEventId\`, \`tagId\`)
      ) ENGINE=InnoDB
    `);

    // Add foreign key constraints
    await queryRunner.query(`ALTER TABLE \`blogs\` ADD CONSTRAINT \`FK_blog_category\` FOREIGN KEY (\`categoryId\`) REFERENCES \`categories\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
    await queryRunner.query(`ALTER TABLE \`blogs\` ADD CONSTRAINT \`FK_blog_author\` FOREIGN KEY (\`authorId\`) REFERENCES \`users\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
    await queryRunner.query(`ALTER TABLE \`workshops\` ADD CONSTRAINT \`FK_workshop_category\` FOREIGN KEY (\`categoryId\`) REFERENCES \`categories\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
    await queryRunner.query(`ALTER TABLE \`workshops\` ADD CONSTRAINT \`FK_workshop_instructor\` FOREIGN KEY (\`instructorId\`) REFERENCES \`users\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
    await queryRunner.query(`ALTER TABLE \`ctf_events\` ADD CONSTRAINT \`FK_ctf_organizer\` FOREIGN KEY (\`organizerId\`) REFERENCES \`users\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`);
    
    // Junction table foreign keys
    await queryRunner.query(`ALTER TABLE \`blog_tags\` ADD CONSTRAINT \`FK_blog_tags_blog\` FOREIGN KEY (\`blogId\`) REFERENCES \`blogs\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
    await queryRunner.query(`ALTER TABLE \`blog_tags\` ADD CONSTRAINT \`FK_blog_tags_tag\` FOREIGN KEY (\`tagId\`) REFERENCES \`tags\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
    await queryRunner.query(`ALTER TABLE \`workshop_tags\` ADD CONSTRAINT \`FK_workshop_tags_workshop\` FOREIGN KEY (\`workshopId\`) REFERENCES \`workshops\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
    await queryRunner.query(`ALTER TABLE \`workshop_tags\` ADD CONSTRAINT \`FK_workshop_tags_tag\` FOREIGN KEY (\`tagId\`) REFERENCES \`tags\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
    await queryRunner.query(`ALTER TABLE \`ctf_tags\` ADD CONSTRAINT \`FK_ctf_tags_ctf\` FOREIGN KEY (\`ctfEventId\`) REFERENCES \`ctf_events\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
    await queryRunner.query(`ALTER TABLE \`ctf_tags\` ADD CONSTRAINT \`FK_ctf_tags_tag\` FOREIGN KEY (\`tagId\`) REFERENCES \`tags\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);

    // Insert default data
    await this.insertDefaultData(queryRunner);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop foreign key constraints
    await queryRunner.query(`ALTER TABLE \`ctf_tags\` DROP FOREIGN KEY \`FK_ctf_tags_tag\``);
    await queryRunner.query(`ALTER TABLE \`ctf_tags\` DROP FOREIGN KEY \`FK_ctf_tags_ctf\``);
    await queryRunner.query(`ALTER TABLE \`workshop_tags\` DROP FOREIGN KEY \`FK_workshop_tags_tag\``);
    await queryRunner.query(`ALTER TABLE \`workshop_tags\` DROP FOREIGN KEY \`FK_workshop_tags_workshop\``);
    await queryRunner.query(`ALTER TABLE \`blog_tags\` DROP FOREIGN KEY \`FK_blog_tags_tag\``);
    await queryRunner.query(`ALTER TABLE \`blog_tags\` DROP FOREIGN KEY \`FK_blog_tags_blog\``);
    await queryRunner.query(`ALTER TABLE \`ctf_events\` DROP FOREIGN KEY \`FK_ctf_organizer\``);
    await queryRunner.query(`ALTER TABLE \`workshops\` DROP FOREIGN KEY \`FK_workshop_instructor\``);
    await queryRunner.query(`ALTER TABLE \`workshops\` DROP FOREIGN KEY \`FK_workshop_category\``);
    await queryRunner.query(`ALTER TABLE \`blogs\` DROP FOREIGN KEY \`FK_blog_author\``);
    await queryRunner.query(`ALTER TABLE \`blogs\` DROP FOREIGN KEY \`FK_blog_category\``);

    // Drop tables
    await queryRunner.query(`DROP TABLE \`ctf_tags\``);
    await queryRunner.query(`DROP TABLE \`workshop_tags\``);
    await queryRunner.query(`DROP TABLE \`blog_tags\``);
    await queryRunner.query(`DROP TABLE \`contacts\``);
    await queryRunner.query(`DROP TABLE \`workshops\``);
    await queryRunner.query(`DROP TABLE \`ctf_events\``);
    await queryRunner.query(`DROP TABLE \`blogs\``);
    await queryRunner.query(`DROP TABLE \`tags\``);
    await queryRunner.query(`DROP TABLE \`categories\``);
    await queryRunner.query(`DROP TABLE \`users\``);
  }

  private async insertDefaultData(queryRunner: QueryRunner): Promise<void> {
    // Insert default admin user (password: 'admin123')
    await queryRunner.query(`
      INSERT INTO \`users\` (\`username\`, \`email\`, \`password\`, \`role\`)
      VALUES ('admin', 'admin@vulnhat.lk', '$2b$10$CwTycUXWue0Thq9StjUM0uJ8/9fQqVZFZq5Z0QfFI8kV7F8/9rFqG', 'superadmin')
    `);

    // Insert default categories
    await queryRunner.query(`
      INSERT INTO \`categories\` (\`name\`, \`slug\`, \`description\`, \`color\`)
      VALUES 
        ('Web Security', 'web-security', 'Web application security topics', '#3B82F6'),
        ('Network Security', 'network-security', 'Network and infrastructure security', '#10B981'),
        ('Malware Analysis', 'malware-analysis', 'Malware research and analysis', '#F59E0B'),
        ('Forensics', 'forensics', 'Digital forensics and incident response', '#8B5CF6'),
        ('Cryptography', 'cryptography', 'Cryptographic techniques and analysis', '#EF4444'),
        ('Social Engineering', 'social-engineering', 'Human factor security', '#06B6D4')
    `);

    // Insert default tags
    await queryRunner.query(`
      INSERT INTO \`tags\` (\`name\`, \`slug\`, \`color\`)
      VALUES 
        ('Beginner', 'beginner', '#10B981'),
        ('Intermediate', 'intermediate', '#F59E0B'),
        ('Advanced', 'advanced', '#EF4444'),
        ('CTF', 'ctf', '#8B5CF6'),
        ('Workshop', 'workshop', '#3B82F6'),
        ('Tutorial', 'tutorial', '#06B6D4'),
        ('Tools', 'tools', '#84CC16'),
        ('OWASP', 'owasp', '#F97316'),
        ('Bug Bounty', 'bug-bounty', '#EC4899'),
        ('Penetration Testing', 'penetration-testing', '#6366F1')
    `);
  }
}