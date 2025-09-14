#!/bin/bash

echo "🚀 Setting up VulnHat Development Environment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ and try again."
    exit 1
fi

# Check if MySQL is installed
if ! command -v mysql &> /dev/null; then
    echo "⚠️  MySQL is not detected. Please ensure MySQL is installed and running."
fi

echo "📦 Installing dependencies..."

# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install
echo "✅ Backend dependencies installed"

# Install frontend dependencies  
cd ../frontend
npm install
echo "✅ Frontend dependencies installed"

cd ..

# Create environment files if they don't exist
if [ ! -f backend/.env ]; then
    echo "📝 Creating backend environment file..."
    cp backend/.env.example backend/.env
    echo "⚠️  Please update backend/.env with your MySQL credentials"
fi

if [ ! -f frontend/.env.local ]; then
    echo "📝 Creating frontend environment file..."
    cp frontend/.env.example frontend/.env.local
    echo "✅ Frontend environment file created"
fi

# Create uploads directory
mkdir -p backend/uploads
echo "📁 Created uploads directory"

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update backend/.env with your MySQL database credentials"
echo "2. Create MySQL database: CREATE DATABASE vulnhat;"
echo "3. Run database migrations: cd backend && npm run migration:run"
echo "4. Start development servers: npm run dev"
echo ""
echo "📖 For detailed instructions, see README.md"