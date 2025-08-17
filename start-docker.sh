#!/bin/bash

# Amit Wolf Real Estate - Docker Setup Script
echo "🏠 Setting up Amit Wolf Real Estate Application with Docker..."

# Check if Docker and Docker Compose are installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Function to setup environment files
setup_env_files() {
    echo "📝 Setting up environment files..."
    
    # Backend environment
    if [ ! -f "./backend/.env" ]; then
        cp ./backend/.env.docker ./backend/.env
        echo "✅ Backend environment file created"
    fi
    
    # Frontend environment
    if [ ! -f "./frontend/.env" ]; then
        cp ./frontend/.env.docker ./frontend/.env
        echo "✅ Frontend environment file created"
    fi
}

# Function to build and start services
start_services() {
    echo "🚀 Building and starting services..."
    
    # Build images
    docker-compose build --no-cache
    
    # Start services
    docker-compose up -d
    
    echo "⏳ Waiting for services to be ready..."
    sleep 10
    
    # Check service health
    echo "🔍 Checking service health..."
    docker-compose ps
}

# Function to show service URLs
show_urls() {
    echo ""
    echo "🌐 Application URLs:"
    echo "   Frontend: http://localhost:3000"
    echo "   Backend API: http://localhost:8001"
    echo "   MongoDB: mongodb://localhost:27017"
    echo ""
    echo "👤 Admin Login:"
    echo "   URL: http://localhost:3000/admin/login"
    echo "   Username: amit"
    echo "   Password: wolf2025"
    echo ""
}

# Function to show helpful commands
show_commands() {
    echo "📚 Useful Commands:"
    echo "   Stop services:     docker-compose down"
    echo "   View logs:         docker-compose logs -f [service_name]"
    echo "   Restart service:   docker-compose restart [service_name]"
    echo "   Rebuild & start:   docker-compose up --build -d"
    echo "   Clean everything:  docker-compose down -v && docker system prune -f"
    echo ""
}

# Main execution
main() {
    setup_env_files
    start_services
    show_urls
    show_commands
    
    echo "✅ Setup complete! Your application is ready."
    echo "🎉 Visit http://localhost:3000 to see your real estate website!"
}

# Development mode option
if [ "$1" = "dev" ]; then
    echo "🛠️  Starting in development mode..."
    docker-compose --profile dev up -d
    echo "🛠️  Development frontend available at: http://localhost:3001"
else
    main
fi