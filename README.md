# 🛡️ VulnHat - Elite Cybersecurity Platform

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-14.0+-black.svg?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18.0+-green.svg?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0+-blue.svg?style=for-the-badge&logo=mysql)](https://mysql.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.0+-06B6D4.svg?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

**Sri Lanka's Most Advanced Cybersecurity Learning & Competition Platform**

[🚀 Live Demo](https://vulnhat.com) • [📖 Documentation](./docs) • [🐛 Report Bug](https://github.com/yourusername/vulnhat/issues) • [💡 Request Feature](https://github.com/yourusername/vulnhat/issues)

</div>

---

## 🎯 **About VulnHat**

VulnHat is an elite cybersecurity platform designed for security enthusiasts, researchers, and professionals. Our mission is to advance cybersecurity knowledge through hands-on learning, competitive challenges, and community collaboration.

### ✨ **Key Features**

- 🏆 **Elite CTF Competitions** - Real-world scenarios with advanced challenges
- 🎓 **Expert-Led Workshops** - Learn from industry leaders and certified professionals  
- 🔬 **Advanced Security Labs** - State-of-the-art virtual environments for practical learning
- 📚 **Knowledge Hub** - Comprehensive blog with cutting-edge security insights
- 🌟 **Community Driven** - Connect with Sri Lanka's top security professionals
- 🎖️ **Certification Programs** - Industry-recognized credentials and achievements

---

## 🏗️ **Architecture**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│                 │    │                 │    │                 │
│   Frontend      │◄──►│   Backend       │◄──►│   MySQL         │
│   (Next.js)     │    │   (Node.js)     │    │   Database      │
│                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### **Tech Stack**

#### **Frontend**
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Heroicons
- **Deployment**: Vercel / VPS

#### **Backend**
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript/JavaScript
- **Database**: MySQL 8.0+
- **Authentication**: JWT + bcrypt
- **File Upload**: Multer
- **Security**: Helmet, CORS, Rate Limiting

#### **Database**
- **Primary**: MySQL with InnoDB engine
- **Charset**: utf8mb4 (full Unicode support)
- **Migrations**: Custom migration system
- **Backup**: Automated MySQL dumps

---

## 🚀 **Quick Start**

### **Prerequisites**

Before you begin, ensure you have the following installed:

- **Node.js** 18.0 or higher
- **MySQL** 8.0 or higher  
- **Git**
- **npm** or **yarn**

### **Installation**

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/vulnhat.git
   cd vulnhat
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   
   # Create environment file
   cp .env.example .env
   # Edit .env with your database credentials
   ```

3. **Setup Database**
   ```sql
   -- Login to MySQL
   mysql -u root -p
   
   -- Create database and user
   CREATE DATABASE vulnhat_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'vulnhat_user'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON vulnhat_db.* TO 'vulnhat_user'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;
   ```

4. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   
   # Create environment file
   cp .env.example .env.local
   # Edit .env.local with your API URL
   ```

5. **Run the Application**
   ```bash
   # Terminal 1: Start Backend
   cd backend
   npm run dev
   
   # Terminal 2: Start Frontend  
   cd frontend
   npm run dev
   ```

6. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

---

## 📁 **Project Structure**

```
vulnhat/
├── frontend/                 # Next.js Frontend Application
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   ├── components/      # Reusable UI components
│   │   ├── lib/            # Utility functions
│   │   └── styles/         # Global styles
│   ├── public/             # Static assets
│   └── package.json
│
├── backend/                 # Node.js Backend API
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Custom middleware
│   │   └── utils/          # Utility functions
│   ├── database/           # Database migrations & seeds
│   └── package.json
│
├── docs/                   # Documentation
├── .github/               # GitHub workflows & templates
├── README.md
└── DEPLOYMENT_GUIDE.md
```

---

## 🌐 **API Endpoints**

### **Authentication**
```
POST   /api/auth/register     - User registration
POST   /api/auth/login        - User login
POST   /api/auth/logout       - User logout  
GET    /api/auth/me           - Get current user
```

### **Blogs**
```
GET    /api/blogs             - Get all blogs
GET    /api/blogs/:id         - Get blog by ID
POST   /api/blogs             - Create new blog (Admin)
PUT    /api/blogs/:id         - Update blog (Admin)
DELETE /api/blogs/:id         - Delete blog (Admin)
```

### **CTF Events**
```
GET    /api/ctf               - Get all CTF events
GET    /api/ctf/:id           - Get CTF event by ID
POST   /api/ctf               - Create CTF event (Admin)
PUT    /api/ctf/:id           - Update CTF event (Admin)
DELETE /api/ctf/:id           - Delete CTF event (Admin)
```

### **Workshops**
```
GET    /api/workshops         - Get all workshops
GET    /api/workshops/:id     - Get workshop by ID
POST   /api/workshops         - Create workshop (Admin)
PUT    /api/workshops/:id     - Update workshop (Admin)
DELETE /api/workshops/:id     - Delete workshop (Admin)
```

---

## 🔧 **Environment Variables**

### **Backend (.env)**
```env
NODE_ENV=development
PORT=3001

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=vulnhat_db
DB_USER=vulnhat_user
DB_PASSWORD=your_secure_password

# Authentication
JWT_SECRET=your_jwt_secret_key_minimum_32_characters
SESSION_SECRET=your_session_secret

# Security
BCRYPT_ROUNDS=12
CORS_ORIGIN=http://localhost:3000

# File Upload
UPLOAD_DIR=uploads
MAX_FILE_SIZE=5000000
```

### **Frontend (.env.local)**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret
```

---

## 📊 **Database Schema**

### **Core Tables**
- `users` - User accounts and profiles
- `blogs` - Blog posts and articles  
- `ctf_events` - CTF competition events
- `workshops` - Training workshops and sessions
- `categories` - Content categorization
- `tags` - Content tagging system

### **Relationships**
- Users can create multiple blogs, CTF events, and workshops
- Content can have multiple categories and tags
- Many-to-many relationships for user enrollments and participations

---

## 🚀 **Deployment**

### **VPS Deployment**
Follow our comprehensive [Deployment Guide](./DEPLOYMENT_GUIDE.md) for production deployment on a VPS with:
- Ubuntu 22.04 LTS
- Nginx reverse proxy
- PM2 process manager
- MySQL database
- SSL certificates
- Automated backups

### **Docker Deployment** (Coming Soon)
```bash
# Build and run with Docker Compose
docker-compose up --build
```

---

## 🤝 **Contributing**

We welcome contributions from the cybersecurity community! Here's how you can help:

### **How to Contribute**

1. **Fork the Repository**
   ```bash
   git fork https://github.com/yourusername/vulnhat.git
   ```

2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make Your Changes**
   - Follow our coding standards
   - Write tests for new features
   - Update documentation

4. **Commit Your Changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```

5. **Push to Branch**
   ```bash
   git push origin feature/amazing-feature
   ```

6. **Open a Pull Request**
   - Describe your changes
   - Link related issues
   - Request review

### **Development Guidelines**

- **Code Style**: Use ESLint and Prettier configurations
- **Commits**: Follow conventional commit messages
- **Testing**: Write unit tests for new features
- **Documentation**: Update relevant documentation

---

## 🐛 **Bug Reports & Feature Requests**

### **Reporting Bugs**
If you discover a security vulnerability or bug, please:

1. **Security Issues**: Email directly to security@vulnhat.com
2. **General Bugs**: Create an issue using our bug report template
3. **Include**: Steps to reproduce, expected behavior, screenshots

### **Feature Requests**
Have an idea for VulnHat? We'd love to hear it!

1. Check existing feature requests
2. Create a new issue with the feature template
3. Describe the use case and expected behavior

---

## 📄 **License**

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 VulnHat Platform

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files...
```

---

## 🙏 **Acknowledgments**

- **Sri Lankan Cybersecurity Community** - For inspiration and support
- **Open Source Contributors** - For the amazing tools and libraries
- **Security Researchers** - For sharing knowledge and best practices
- **Beta Testers** - For helping us improve the platform

---

## 📞 **Contact & Support**

<div align="center">

**VulnHat Platform Team**

[![Website](https://img.shields.io/badge/Website-vulnhat.com-blue?style=for-the-badge)](https://vulnhat.com)
[![Email](https://img.shields.io/badge/Email-contact@vulnhat.com-red?style=for-the-badge)](mailto:contact@vulnhat.com)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-purple?style=for-the-badge)](https://discord.gg/vulnhat)
[![Twitter](https://img.shields.io/badge/Twitter-@vulnhat-blue?style=for-the-badge)](https://twitter.com/vulnhat)

**Made with ❤️ in Sri Lanka 🇱🇰**

</div>

---

## 🎯 **Roadmap**

### **Phase 1: Core Platform** ✅
- [x] User authentication & profiles
- [x] Blog system with admin panel
- [x] CTF events management
- [x] Workshop scheduling system
- [x] Responsive design & animations

### **Phase 2: Enhanced Features** 🚧
- [ ] Real-time CTF scoring system
- [ ] Interactive workshop labs
- [ ] User achievements & badges
- [ ] Community forums
- [ ] Mobile application

### **Phase 3: Advanced Platform** 📅
- [ ] AI-powered learning recommendations
- [ ] Automated vulnerability scanners
- [ ] Collaborative workspace
- [ ] Enterprise integrations
- [ ] API marketplace

---

<div align="center">

**⭐ Star this repository if you found it helpful!**

**🔐 Happy Hacking & Stay Secure! 🛡️**

</div>