## 🚀 **VPS Deployment Guide for VulnHat Platform (MySQL)**

### **Step 1: VPS Setup & Initial Configuration**

#### **1.1 Choose a VPS Provider**
- **Recommended**: DigitalOcean, Linode, Vultr, or AWS EC2
- **Minimum Specs**: 2GB RAM, 2 CPU cores, 40GB SSD
- **OS**: Ubuntu 22.04 LTS (recommended)

#### **1.2 Initial Server Setup**
```bash
# Connect to your VPS
ssh root@your_server_ip

# Update system
apt update && apt upgrade -y

# Create a new user with sudo privileges
adduser vulnhat
usermod -aG sudo vulnhat

# Switch to new user
su - vulnhat
```

### **Step 2: Install Required Software**

#### **2.1 Install Node.js & npm**
```bash
# Install Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version
npm --version
```

#### **2.2 Install PM2 (Process Manager)**
```bash
sudo npm install -g pm2
```

#### **2.3 Install Nginx (Web Server)**
```bash
sudo apt install nginx -y
sudo systemctl start nginx
sudo systemctl enable nginx
```

#### **2.4 Install MySQL Database**
```bash
# Install MySQL server
sudo apt install mysql-server -y
sudo systemctl start mysql
sudo systemctl enable mysql

# Secure MySQL installation
sudo mysql_secure_installation
# Follow prompts: Set strong root password, remove anonymous users, disable remote root login, remove test database

# Create database and user
sudo mysql -u root -p
```

**In MySQL console:**
```sql
CREATE DATABASE vulnhat_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'vulnhat_user'@'localhost' IDENTIFIED BY 'your_secure_password_here';
GRANT ALL PRIVILEGES ON vulnhat_db.* TO 'vulnhat_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### **Step 3: Deploy Your Application**

#### **3.1 Clone Your Repository**
```bash
cd /home/vulnhat
git clone https://github.com/your-username/vulnhat.git
cd vulnhat
```

#### **3.2 Setup Backend**
```bash
cd backend
npm install

# Create .env file
nano .env
```

Add this to your `.env` file:
```env
NODE_ENV=production
PORT=3001

# MySQL Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=vulnhat_db
DB_USER=vulnhat_user
DB_PASSWORD=your_secure_password_here

# Or use DATABASE_URL format if your backend expects it
DATABASE_URL=mysql://vulnhat_user:your_secure_password_here@localhost:3306/vulnhat_db

JWT_SECRET=your_super_secure_jwt_secret_here_minimum_32_characters
CORS_ORIGIN=https://yourdomain.com

# Additional security
SESSION_SECRET=your_session_secret_here
BCRYPT_ROUNDS=12
```

#### **3.3 Setup Frontend**
```bash
cd ../frontend
npm install

# Create .env.local file
nano .env.local
```

Add this to your `.env.local` file:
```env
NEXT_PUBLIC_API_URL=https://yourdomain.com/api
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your_nextauth_secret_here
```

#### **3.4 Build Frontend**
```bash
npm run build
```

### **Step 4: Database Setup & Migration**

#### **4.1 Run Database Migrations**
```bash
cd /home/vulnhat/vulnhat/backend

# If you have migration scripts
npm run migrate

# If you have seed data
npm run seed

# Or manually import your SQL schema
mysql -u vulnhat_user -p vulnhat_db < database/schema.sql
```

#### **4.2 Test Database Connection**
```bash
# Create a simple test script
nano test-db.js
```

Add this test:
```javascript
const mysql = require('mysql2/promise');

async function testConnection() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'vulnhat_user',
      password: 'your_secure_password_here',
      database: 'vulnhat_db'
    });
    
    console.log('✅ MySQL connection successful!');
    await connection.end();
  } catch (error) {
    console.error('❌ MySQL connection failed:', error.message);
  }
}

testConnection();
```

```bash
node test-db.js
rm test-db.js
```

### **Step 5: Configure PM2 for Process Management**

#### **5.1 Create PM2 Ecosystem File**
```bash
cd /home/vulnhat/vulnhat
nano ecosystem.config.js
```

Add this configuration:
```javascript
module.exports = {
  apps: [
    {
      name: 'vulnhat-backend',
      cwd: '/home/vulnhat/vulnhat/backend',
      script: 'server.js', // or 'index.js' depending on your setup
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
      instances: 1,
      exec_mode: 'cluster',
      max_memory_restart: '1G',
      error_file: '/home/vulnhat/logs/backend-error.log',
      out_file: '/home/vulnhat/logs/backend-out.log',
      log_file: '/home/vulnhat/logs/backend-combined.log',
      time: true,
      restart_delay: 4000,
      max_restarts: 10,
      min_uptime: '10s'
    },
    {
      name: 'vulnhat-frontend',
      cwd: '/home/vulnhat/vulnhat/frontend',
      script: 'npm',
      args: 'start',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      instances: 1,
      exec_mode: 'cluster',
      max_memory_restart: '1G',
      error_file: '/home/vulnhat/logs/frontend-error.log',
      out_file: '/home/vulnhat/logs/frontend-out.log',
      log_file: '/home/vulnhat/logs/frontend-combined.log',
      time: true,
      restart_delay: 4000,
      max_restarts: 10,
      min_uptime: '10s'
    }
  ]
}
```

#### **5.2 Create Logs Directory & Start Applications**
```bash
mkdir -p /home/vulnhat/logs

# Start applications with PM2
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
# Follow the instructions provided by the command above
```

### **Step 6: Configure Nginx as Reverse Proxy**

#### **6.1 Create Nginx Configuration**
```bash
sudo nano /etc/nginx/sites-available/vulnhat
```

Add this configuration:
```nginx
# Rate limiting
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
limit_req_zone $binary_remote_addr zone=app:10m rate=30r/s;

server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/javascript
        application/xml+rss
        application/json;

    # Frontend (Next.js)
    location / {
        limit_req zone=app burst=20 nodelay;
        
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Backend API
    location /api {
        limit_req zone=api burst=10 nodelay;
        
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Static files caching
    location /_next/static {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # Image optimization
    location ~* \.(jpg|jpeg|png|gif|ico|svg)$ {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=86400";
    }

    # Font files
    location ~* \.(woff|woff2|ttf|eot)$ {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=31536000";
        add_header Access-Control-Allow-Origin "*";
    }
}
```

#### **6.2 Enable Site & Test Configuration**
```bash
# Enable the site
sudo ln -s /etc/nginx/sites-available/vulnhat /etc/nginx/sites-enabled/

# Remove default site
sudo rm /etc/nginx/sites-enabled/default

# Test configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

### **Step 7: Setup SSL Certificate (Let's Encrypt)**

#### **7.1 Install Certbot**
```bash
sudo apt install certbot python3-certbot-nginx -y
```

#### **7.2 Obtain SSL Certificate**
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Test automatic renewal
sudo certbot renew --dry-run
```

#### **7.3 Setup Auto-renewal**
```bash
sudo crontab -e
# Add this line:
0 12 * * * /usr/bin/certbot renew --quiet
```

### **Step 8: Configure Firewall**

```bash
# Enable UFW
sudo ufw enable

# Allow SSH, HTTP, and HTTPS
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'

# Allow MySQL (only if external access needed)
# sudo ufw allow 3306

# Check status
sudo ufw status
```

### **Step 9: MySQL Performance Optimization**

#### **9.1 Configure MySQL**
```bash
sudo nano /etc/mysql/mysql.conf.d/mysqld.cnf
```

Add these optimizations:
```ini
# Add under [mysqld] section
innodb_buffer_pool_size = 512M
innodb_log_file_size = 128M
innodb_flush_log_at_trx_commit = 2
query_cache_type = 1
query_cache_size = 32M
max_connections = 200
wait_timeout = 600
interactive_timeout = 600

# Character set
character-set-server = utf8mb4
collation-server = utf8mb4_unicode_ci
```

```bash
# Restart MySQL
sudo systemctl restart mysql
```

### **Step 10: Database Backup Strategy**

#### **10.1 Database Backup Script**
```bash
nano /home/vulnhat/backup-db.sh
```

Add:
```bash
#!/bin/bash

# Configuration
DB_USER="vulnhat_user"
DB_PASSWORD="your_secure_password_here"
DB_NAME="vulnhat_db"
BACKUP_DIR="/home/vulnhat/backups"
DATE=$(date +%Y%m%d_%H%M%S)

# Create backup directory
mkdir -p $BACKUP_DIR

# Create backup
mysqldump -u $DB_USER -p$DB_PASSWORD $DB_NAME > $BACKUP_DIR/vulnhat_db_$DATE.sql

# Compress backup
gzip $BACKUP_DIR/vulnhat_db_$DATE.sql

# Keep only last 7 days of backups
find $BACKUP_DIR -name "vulnhat_db_*.sql.gz" -mtime +7 -delete

echo "✅ Database backup completed: vulnhat_db_$DATE.sql.gz"
```

#### **10.2 Setup Automated Backups**
```bash
chmod +x /home/vulnhat/backup-db.sh

# Test backup
./backup-db.sh

# Schedule daily backups at 2 AM
crontab -e
# Add: 0 2 * * * /home/vulnhat/backup-db.sh
```

### **Step 11: Deployment Script**

#### **11.1 Create Deployment Script**
```bash
nano /home/vulnhat/deploy.sh
```

Add this script:
```bash
#!/bin/bash

echo "🚀 Deploying VulnHat Platform..."

# Navigate to project directory
cd /home/vulnhat/vulnhat

# Create backup before deployment
echo "📦 Creating database backup..."
/home/vulnhat/backup-db.sh

# Pull latest changes
echo "⬇️  Pulling latest changes..."
git pull origin main

# Update backend
echo "🔧 Updating backend..."
cd backend
npm install --production

# Run migrations if any
if [ -f "migrate.js" ] || [ -f "package.json" ]; then
    echo "🗃️  Running database migrations..."
    npm run migrate 2>/dev/null || echo "No migrations to run"
fi

# Update frontend
echo "🎨 Updating frontend..."
cd ../frontend
npm install --production
npm run build

# Restart applications
echo "🔄 Restarting applications..."
pm2 restart vulnhat-backend
pm2 restart vulnhat-frontend

# Wait for apps to start
sleep 10

echo "✅ Deployment complete!"
echo "🔍 Checking application status..."
pm2 status

echo "🌐 Testing application..."
curl -f http://localhost:3000 > /dev/null 2>&1 && echo "✅ Frontend: OK" || echo "❌ Frontend: ERROR"
curl -f http://localhost:3001/api/health > /dev/null 2>&1 && echo "✅ Backend: OK" || echo "❌ Backend: ERROR"
```

Make it executable:
```bash
chmod +x /home/vulnhat/deploy.sh
```

### **Step 12: Monitoring & Health Checks**

#### **12.1 MySQL Monitoring Script**
```bash
nano /home/vulnhat/monitor-mysql.sh
```

Add:
```bash
#!/bin/bash

# Check MySQL status
if ! systemctl is-active --quiet mysql; then
    echo "❌ MySQL is not running. Attempting to restart..."
    sudo systemctl restart mysql
    sleep 5
    
    if systemctl is-active --quiet mysql; then
        echo "✅ MySQL restarted successfully"
    else
        echo "🚨 Failed to restart MySQL. Manual intervention required."
        exit 1
    fi
fi

# Check database connection
mysql -u vulnhat_user -p'your_secure_password_here' -e "SELECT 1;" vulnhat_db > /dev/null 2>&1

if [ $? -eq 0 ]; then
    echo "✅ Database connection: OK"
else
    echo "❌ Database connection: FAILED"
    exit 1
fi

# Check database size
DB_SIZE=$(mysql -u vulnhat_user -p'your_secure_password_here' -e "
SELECT ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) AS 'DB Size in MB'
FROM information_schema.tables 
WHERE table_schema='vulnhat_db';" -s -N)

echo "📊 Database size: ${DB_SIZE} MB"

# Check for slow queries
SLOW_QUERIES=$(mysql -u vulnhat_user -p'your_secure_password_here' -e "SHOW GLOBAL STATUS LIKE 'Slow_queries';" -s -N | awk '{print $2}')
echo "⏱️  Slow queries: ${SLOW_QUERIES}"
```

```bash
chmod +x /home/vulnhat/monitor-mysql.sh

# Add to crontab for regular monitoring
crontab -e
# Add: */15 * * * * /home/vulnhat/monitor-mysql.sh >> /home/vulnhat/logs/mysql-monitor.log 2>&1
```

### **Step 13: Security Hardening**

#### **13.1 MySQL Security**
```bash
# Login to MySQL
sudo mysql -u root -p
```

```sql
-- Remove unnecessary users
DELETE FROM mysql.user WHERE User='';
DELETE FROM mysql.user WHERE User='root' AND Host NOT IN ('localhost', '127.0.0.1', '::1');

-- Update root password
ALTER USER 'root'@'localhost' IDENTIFIED BY 'very_secure_root_password';

-- Disable remote root access
UPDATE mysql.user SET Host='localhost' WHERE User='root';

-- Remove test database
DROP DATABASE IF EXISTS test;
DELETE FROM mysql.db WHERE Db='test' OR Db='test_%';

-- Flush privileges
FLUSH PRIVILEGES;
EXIT;
```

#### **13.2 System Security**
```bash
# Disable root login
sudo nano /etc/ssh/sshd_config
# Set: PermitRootLogin no
# Set: PasswordAuthentication no (if using SSH keys)

# Change SSH port (optional)
# Set: Port 2222

# Restart SSH
sudo systemctl restart ssh

# Install fail2ban
sudo apt install fail2ban -y
sudo systemctl enable fail2ban

# Configure fail2ban for Nginx
sudo nano /etc/fail2ban/jail.local
```

Add to fail2ban config:
```ini
[nginx-http-auth]
enabled = true

[nginx-limit-req]
enabled = true
```

### **Step 14: Performance Monitoring**

#### **14.1 Useful PM2 Commands**
```bash
# Check application status
pm2 status

# View logs
pm2 logs
pm2 logs vulnhat-backend
pm2 logs vulnhat-frontend

# Real-time monitoring
pm2 monit

# Restart applications
pm2 restart all
pm2 restart vulnhat-backend

# Stop applications
pm2 stop all

# View detailed info
pm2 show vulnhat-backend
```

#### **14.2 MySQL Monitoring Commands**
```bash
# Check MySQL status
sudo systemctl status mysql

# Monitor MySQL processes
mysql -u root -p -e "SHOW PROCESSLIST;"

# Check MySQL performance
mysql -u root -p -e "SHOW GLOBAL STATUS LIKE 'Threads_connected';"
mysql -u root -p -e "SHOW GLOBAL STATUS LIKE 'Queries';"

# Check database sizes
mysql -u root -p -e "
SELECT 
    table_schema AS 'Database',
    ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) AS 'Size (MB)'
FROM information_schema.tables 
GROUP BY table_schema;
"
```

### **Step 15: Domain & DNS Setup**

1. **Point your domain to your VPS IP**:
   - A record: `yourdomain.com` → `your_vps_ip`
   - A record: `www.yourdomain.com` → `your_vps_ip`

2. **Update environment variables** with your actual domain

### **Step 16: Final Checks & Testing**

```bash
# Check all services
sudo systemctl status nginx
sudo systemctl status mysql
pm2 status

# Test database connection
mysql -u vulnhat_user -p vulnhat_db -e "SELECT 1;"

# Test your website
curl -I https://yourdomain.com

# Check SSL
curl -I https://yourdomain.com | grep -i strict

# Test API endpoints
curl -X GET https://yourdomain.com/api/health
```

## 🎯 **Quick Deployment Checklist**

- [ ] VPS setup with Ubuntu 22.04
- [ ] Node.js, Nginx, MySQL installed
- [ ] Repository cloned and dependencies installed  
- [ ] MySQL database and user created
- [ ] Environment variables configured for MySQL
- [ ] PM2 ecosystem configured and running
- [ ] Nginx reverse proxy configured with security headers
- [ ] SSL certificate installed
- [ ] Firewall configured
- [ ] Database schema imported and tested
- [ ] Domain DNS pointed to VPS
- [ ] Backup strategy implemented (MySQL dumps)
- [ ] Monitoring and health checks in place
- [ ] Security hardening completed

## 🔧 **Troubleshooting Commands**

```bash
# Application logs
pm2 logs
sudo tail -f /var/log/nginx/error.log

# MySQL logs
sudo tail -f /var/log/mysql/error.log

# Check ports
sudo netstat -tlnp | grep :80
sudo netstat -tlnp | grep :3000
sudo netstat -tlnp | grep :3001
sudo netstat -tlnp | grep :3306

# Restart services
pm2 restart all
sudo systemctl restart nginx
sudo systemctl restart mysql

# Test database
mysql -u vulnhat_user -p vulnhat_db
```

## 🚨 **Common MySQL Issues & Solutions**

### **Connection Issues**
```bash
# Check if MySQL is running
sudo systemctl status mysql

# Check MySQL logs
sudo tail -f /var/log/mysql/error.log

# Test connection
mysql -u vulnhat_user -p -h localhost vulnhat_db
```

### **Permission Issues**
```sql
-- Grant proper permissions
GRANT ALL PRIVILEGES ON vulnhat_db.* TO 'vulnhat_user'@'localhost';
FLUSH PRIVILEGES;
```

### **Performance Issues**
```bash
# Check MySQL configuration
mysql -u root -p -e "SHOW VARIABLES LIKE 'innodb_buffer_pool_size';"

# Monitor slow queries
mysql -u root -p -e "SHOW GLOBAL STATUS LIKE 'Slow_queries';"
```

Your VulnHat platform with MySQL should now be live and accessible at your domain! 🚀🔐✨