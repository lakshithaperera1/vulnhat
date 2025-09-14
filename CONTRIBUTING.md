# 🤝 Contributing to VulnHat

First off, thank you for considering contributing to VulnHat! It's people like you that make VulnHat such a great cybersecurity platform for the Sri Lankan community and beyond.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Guidelines](#development-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Security Vulnerabilities](#security-vulnerabilities)

## 📜 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

### Our Pledge

We pledge to make participation in our project and community a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, education, socio-economic status, nationality, personal appearance, race, religion, or sexual identity and orientation.

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0 or higher
- MySQL 8.0 or higher
- Git
- Basic knowledge of TypeScript/JavaScript, React, and MySQL

### Development Setup

1. **Fork and Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/vulnhat.git
   cd vulnhat
   ```

2. **Install Dependencies**
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```

3. **Setup Environment Variables**
   ```bash
   # Backend
   cd backend
   cp .env.example .env
   # Edit .env with your configuration
   
   # Frontend
   cd ../frontend
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Setup Database**
   ```sql
   mysql -u root -p
   CREATE DATABASE vulnhat_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'vulnhat_user'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON vulnhat_db.* TO 'vulnhat_user'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;
   ```

5. **Start Development Servers**
   ```bash
   # Terminal 1: Backend
   cd backend
   npm run dev
   
   # Terminal 2: Frontend
   cd frontend
   npm run dev
   ```

## 🎯 How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check the existing issues as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible.

**Bug Report Template:**
```markdown
**Describe the Bug**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected Behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Environment:**
 - OS: [e.g. Ubuntu 22.04]
 - Browser: [e.g. Chrome 119]
 - Node.js Version: [e.g. 18.17.0]
 - MySQL Version: [e.g. 8.0.35]

**Additional Context**
Add any other context about the problem here.
```

### 💡 Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

- **Clear title** and description
- **Use case** for the enhancement
- **Expected behavior**
- **Mockups or wireframes** if applicable

### 🔧 Code Contributions

#### Areas We Need Help With:

1. **Frontend Development**
   - UI/UX improvements
   - New component development
   - Performance optimizations
   - Accessibility improvements

2. **Backend Development**
   - API endpoint development
   - Database optimization
   - Security enhancements
   - Testing coverage

3. **Security Features**
   - Vulnerability assessments
   - Security best practices implementation
   - Penetration testing scenarios
   - Security documentation

4. **DevOps & Infrastructure**
   - Docker containerization
   - CI/CD pipeline improvements
   - Monitoring and logging
   - Performance optimization

## 🛠️ Development Guidelines

### Code Style

#### Frontend (TypeScript/React)
- Use **TypeScript** for type safety
- Follow **React** best practices and hooks patterns
- Use **Tailwind CSS** for styling
- Follow the existing component structure
- Use **ESLint** and **Prettier** configurations

#### Backend (Node.js)
- Use **TypeScript** or **JavaScript ES6+**
- Follow **Express.js** best practices
- Use proper error handling and logging
- Implement proper input validation
- Follow RESTful API principles

### Naming Conventions

```javascript
// Variables and functions: camelCase
const userName = 'johndoe';
function getUserData() { }

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.vulnhat.com';

// Classes and Components: PascalCase
class UserService { }
function BlogCard() { }

// Files: kebab-case or PascalCase for components
user-service.ts
BlogCard.tsx
```

### Database Guidelines

- Use **meaningful table names** (plural nouns)
- Use **snake_case** for column names
- Always include `created_at` and `updated_at` timestamps
- Use proper **foreign key constraints**
- Add **indexes** for frequently queried columns

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
type(scope): description

feat(auth): add JWT token refresh mechanism
fix(blog): resolve pagination issue on mobile devices
docs(api): update authentication endpoint documentation
style(ui): improve button hover animations
refactor(db): optimize user query performance
test(auth): add unit tests for login functionality
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Testing

#### Frontend Testing
```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run e2e tests
npm run test:e2e
```

#### Backend Testing
```bash
# Run unit tests
npm run test

# Run integration tests
npm run test:integration

# Run all tests with coverage
npm run test:coverage
```

### Documentation

- Update **README.md** if you add new features
- Add **JSDoc comments** for functions and classes
- Update **API documentation** for new endpoints
- Include **code examples** in documentation

## 📝 Pull Request Process

### Before Submitting

1. **Check existing PRs** to avoid duplicates
2. **Run tests** and ensure they pass
3. **Update documentation** as needed
4. **Follow code style** guidelines
5. **Rebase your branch** on the latest main

### PR Checklist

- [ ] Code follows the project's style guidelines
- [ ] Self-review of the code has been performed
- [ ] Code is commented where necessary
- [ ] Tests have been added/updated
- [ ] Documentation has been updated
- [ ] No merge conflicts
- [ ] CI/CD checks pass

### PR Template

```markdown
## 📋 Description
Brief description of changes made.

## 🔗 Related Issue
Fixes #(issue number)

## 🧪 Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## 📸 Screenshots (if applicable)
Add screenshots of UI changes.

## 📝 Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Tests added/updated
- [ ] Documentation updated
```

### Review Process

1. **Automated checks** must pass (CI/CD)
2. **Code review** by maintainers
3. **Testing** in development environment
4. **Approval** and merge

## 🚨 Security Vulnerabilities

**DO NOT** create public issues for security vulnerabilities. Instead:

1. **Email directly** to: security@vulnhat.com
2. **Include detailed description** of the vulnerability
3. **Provide steps** to reproduce (if safe)
4. **Allow reasonable time** for fixes before disclosure

We follow responsible disclosure practices and will credit security researchers appropriately.

## 🏷️ Issue Labels

We use labels to organize and prioritize issues:

### Type Labels
- `bug` - Something isn't working
- `enhancement` - New feature or improvement
- `documentation` - Documentation improvements
- `security` - Security-related issues

### Priority Labels
- `priority:high` - Urgent issues
- `priority:medium` - Normal priority
- `priority:low` - Nice to have

### Status Labels
- `status:needs-review` - Awaiting review
- `status:in-progress` - Being worked on
- `status:blocked` - Cannot proceed

### Area Labels
- `area:frontend` - Frontend-related
- `area:backend` - Backend-related
- `area:database` - Database-related
- `area:security` - Security-related
- `area:docs` - Documentation

## 🎉 Recognition

Contributors are recognized in several ways:

1. **Contributors list** in README.md
2. **Release notes** mentions
3. **Hall of Fame** on the website
4. **Contributor badges** for significant contributions
5. **Swag and merchandise** for major contributors

## 📞 Getting Help

If you need help or have questions:

1. **Check existing issues** and documentation
2. **Join our Discord** community
3. **Create a discussion** on GitHub
4. **Email us** at contribute@vulnhat.com

## 🙏 Thank You

Your contributions make VulnHat better for everyone in the cybersecurity community. Whether it's code, documentation, bug reports, or feature suggestions - every contribution matters!

---

**Happy Contributing! 🚀🔐**