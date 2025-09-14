#!/bin/bash

echo "🚀 Deploying VulnHat to Production..."

# Build and deploy with Docker Compose
echo "📦 Building containers..."
docker-compose build

echo "🗄️  Starting services..."
docker-compose up -d

echo "⏳ Waiting for services to start..."
sleep 30

echo "🔄 Running database migrations..."
docker-compose exec backend npm run migration:run

echo "✅ Deployment complete!"
echo ""
echo "Services running:"
echo "- Frontend: http://localhost:3000"
echo "- Backend API: http://localhost:3001"
echo "- MySQL: localhost:3306"
echo ""
echo "To check logs:"
echo "docker-compose logs -f [service-name]"
echo ""
echo "To stop services:"
echo "docker-compose down"