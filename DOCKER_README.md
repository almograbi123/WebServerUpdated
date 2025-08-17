# Amit Wolf Real Estate - Docker Setup 🏠

A complete Docker containerization for the Amit Wolf Real Estate website with React frontend, FastAPI backend, and MongoDB database.

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose installed
- Git (to clone the repository)

### One-Command Setup
```bash
./start-docker.sh
```

This script will:
- Set up environment files
- Build all Docker images
- Start all services
- Show you the application URLs

## 📦 Services

| Service | Port | Description |
|---------|------|-------------|
| Frontend | 3000 | React application (production build) |
| Backend | 8001 | FastAPI REST API |
| MongoDB | 27017 | Database |
| Frontend-Dev | 3001 | React development server (optional) |

## 🛠️ Manual Setup

### 1. Environment Configuration
```bash
# Copy environment files
cp backend/.env.docker backend/.env
cp frontend/.env.docker frontend/.env
```

### 2. Build and Start Services
```bash
# Build all images
docker-compose build

# Start all services
docker-compose up -d

# Check status
docker-compose ps
```

### 3. Access the Application
- **Website**: http://localhost:3000
- **API Documentation**: http://localhost:8001/docs
- **Admin Panel**: http://localhost:3000/admin/login
  - Username: `amit`
  - Password: `wolf2025`

## 🔧 Development Mode

For development with hot reload:
```bash
# Start development environment
docker-compose --profile dev up -d

# Frontend dev server will be available at http://localhost:3001
```

## 📊 Database

### Sample Data
The MongoDB container includes sample properties and an admin user automatically.

### Direct Database Access
```bash
# Connect to MongoDB container
docker exec -it amit-wolf-mongodb mongosh real_estate_db

# View properties
db.properties.find().pretty()

# View contacts
db.contacts.find().pretty()
```

## 🎯 Common Commands

### Service Management
```bash
# Stop all services
docker-compose down

# Restart a specific service
docker-compose restart backend

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Rebuild and restart
docker-compose up --build -d
```

### Maintenance
```bash
# Clean up everything (including data)
docker-compose down -v
docker system prune -f

# Reset database only
docker-compose down
docker volume rm $(docker volume ls -q | grep mongodb)
docker-compose up -d
```

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │     Backend     │    │    MongoDB      │
│   (React)       │    │   (FastAPI)     │    │   (Database)    │
│   Port: 3000    │◄──►│   Port: 8001    │◄──►│   Port: 27017   │
│   Nginx         │    │   Python 3.11   │    │   Version 6.0   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🔒 Security Features

- Non-root user in backend container
- Security headers in Nginx
- Health checks for all services
- Volume mounting for development
- Environment variable isolation

## 📱 Mobile & Desktop Support

The application is fully responsive and tested on:
- Desktop browsers (Chrome, Firefox, Safari)
- Mobile devices (iOS Safari, Android Chrome)
- Tablet devices

## 🌐 Environment Variables

### Backend (.env)
```env
MONGO_URL=mongodb://mongodb:27017/real_estate_db
DB_NAME=real_estate_db
CORS_ORIGINS=*
CLOUDINARY_API_KEY=your_key_here
CLOUDINARY_API_SECRET=your_secret_here
CLOUDINARY_CLOUD=your_cloud_here
```

### Frontend (.env)
```env
REACT_APP_BACKEND_URL=http://localhost:8001
WDS_SOCKET_PORT=3000
```

## 🚨 Troubleshooting

### Services not starting?
```bash
# Check logs
docker-compose logs

# Check Docker status
docker ps
docker-compose ps
```

### Port conflicts?
```bash
# Check what's using the ports
lsof -i :3000
lsof -i :8001
lsof -i :27017

# Stop conflicting services or change ports in docker-compose.yml
```

### Database connection issues?
```bash
# Restart MongoDB
docker-compose restart mongodb

# Check MongoDB logs
docker-compose logs mongodb

# Verify connection
docker exec -it amit-wolf-mongodb mongosh real_estate_db --eval "db.runCommand('ping')"
```

## 🔄 Updates and Deployment

### Development Updates
When you make code changes:
- Frontend: Changes are automatically reflected (hot reload in dev mode)
- Backend: Restart the backend service: `docker-compose restart backend`

### Production Deployment
1. Build optimized images: `docker-compose build --no-cache`
2. Deploy with: `docker-compose up -d`
3. Monitor with: `docker-compose logs -f`

## 📈 Performance

- Frontend: Optimized production build with Nginx
- Backend: FastAPI with async MongoDB driver
- Database: Indexes on frequently queried fields
- Images: Gzip compression and caching headers

---

**Happy coding! 🎉**

For support, contact: amit@wolf-realestate.com