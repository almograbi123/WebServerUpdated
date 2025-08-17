# Deployment Guide

## 🚀 Production Deployment

### Docker Deployment (Recommended)

#### 1. Prepare Production Environment
```bash
# Clone repository
git clone https://github.com/your-username/amit-wolf-realestate.git
cd amit-wolf-realestate

# Create production environment files
cp backend/.env.docker backend/.env
cp frontend/.env.docker frontend/.env
```

#### 2. Configure Environment Variables
Edit `backend/.env`:
```env
MONGO_URL=mongodb://mongodb:27017/real_estate_db
DB_NAME=real_estate_db
CORS_ORIGINS=https://your-domain.com
CLOUDINARY_API_KEY=your_production_key
CLOUDINARY_API_SECRET=your_production_secret
CLOUDINARY_CLOUD=your_cloud_name
JWT_SECRET=your_super_secure_jwt_secret
```

Edit `frontend/.env`:
```env
REACT_APP_BACKEND_URL=https://api.your-domain.com
```

#### 3. Deploy with Docker Compose
```bash
# Build and start services
docker-compose up -d --build

# Check service status
docker-compose ps

# View logs
docker-compose logs -f
```

### Cloud Deployment Options

#### AWS ECS
1. **Build and push images to ECR**
```bash
# Tag and push backend
docker tag amit-wolf-backend:latest your-account.dkr.ecr.region.amazonaws.com/amit-wolf-backend:latest
docker push your-account.dkr.ecr.region.amazonaws.com/amit-wolf-backend:latest

# Tag and push frontend
docker tag amit-wolf-frontend:latest your-account.dkr.ecr.region.amazonaws.com/amit-wolf-frontend:latest
docker push your-account.dkr.ecr.region.amazonaws.com/amit-wolf-frontend:latest
```

2. **Create ECS task definition**
3. **Set up Application Load Balancer**
4. **Configure CloudWatch logging**

#### Google Cloud Run
```bash
# Build and deploy backend
gcloud builds submit --tag gcr.io/your-project/amit-wolf-backend ./backend
gcloud run deploy amit-wolf-backend --image gcr.io/your-project/amit-wolf-backend --platform managed

# Build and deploy frontend
gcloud builds submit --tag gcr.io/your-project/amit-wolf-frontend ./frontend
gcloud run deploy amit-wolf-frontend --image gcr.io/your-project/amit-wolf-frontend --platform managed
```

#### DigitalOcean Droplet
```bash
# Install Docker on droplet
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.17.2/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Deploy application
git clone your-repo
cd amit-wolf-realestate
./start-docker.sh
```

### Database Setup

#### MongoDB Atlas (Recommended for Production)
1. Create cluster on MongoDB Atlas
2. Configure network access
3. Create database user
4. Update connection string in `.env`

#### Self-hosted MongoDB
```bash
# Create MongoDB data directory
mkdir -p /data/mongodb

# Run MongoDB with authentication
docker run -d \
  --name mongodb-prod \
  -p 27017:27017 \
  -v /data/mongodb:/data/db \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=your_secure_password \
  mongo:6.0
```

### SSL/TLS Setup

#### Using Let's Encrypt with Nginx
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d your-domain.com -d api.your-domain.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

#### Nginx Configuration
```nginx
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;
    
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

server {
    listen 443 ssl http2;
    server_name api.your-domain.com;
    
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
    
    location / {
        proxy_pass http://localhost:8001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Monitoring & Logging

#### Docker Logging
```bash
# View live logs
docker-compose logs -f

# View specific service logs
docker-compose logs backend
docker-compose logs frontend
docker-compose logs mongodb

# Log rotation configuration
echo '{
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  }
}' | sudo tee /etc/docker/daemon.json
```

#### Application Monitoring
```bash
# Install monitoring stack
docker run -d \
  --name grafana \
  -p 3001:3000 \
  grafana/grafana

docker run -d \
  --name prometheus \
  -p 9090:9090 \
  prom/prometheus
```

### Backup Strategy

#### Database Backup
```bash
# MongoDB backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
docker exec mongodb-prod mongodump --out /backup/mongodb_$DATE
tar -czf mongodb_backup_$DATE.tar.gz /backup/mongodb_$DATE
aws s3 cp mongodb_backup_$DATE.tar.gz s3://your-backup-bucket/
```

#### Application Backup
```bash
# Backup uploaded files and configuration
tar -czf app_backup_$(date +%Y%m%d).tar.gz \
  /app/uploads \
  /app/backend/.env \
  /app/frontend/.env
```

### Security Hardening

#### Firewall Configuration
```bash
# UFW configuration
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow ssh
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

#### Docker Security
```bash
# Run containers with non-root user
# Limit container resources
# Use read-only filesystems where possible
# Regular security updates
```

### Performance Optimization

#### Frontend Optimization
- Enable Gzip compression
- Set proper cache headers
- Use CDN for static assets
- Optimize images

#### Backend Optimization
- Use connection pooling
- Enable MongoDB indexes
- Implement caching
- Monitor API performance

#### Database Optimization
```javascript
// Create indexes for better performance
db.properties.createIndex({ "location.he": "text", "title.he": "text" });
db.properties.createIndex({ "type": 1 });
db.properties.createIndex({ "price": 1 });
db.contacts.createIndex({ "created_at": -1 });
```

### Health Checks

#### Application Health
```bash
# Check service health
curl -f http://localhost:8001/api/ || exit 1
curl -f http://localhost:3000/ || exit 1

# Database health
docker exec mongodb-prod mongosh --eval "db.runCommand('ping')"
```

#### Monitoring Script
```bash
#!/bin/bash
# health-check.sh
if ! curl -f http://localhost:8001/api/ > /dev/null 2>&1; then
    echo "Backend is down - restarting..."
    docker-compose restart backend
fi

if ! curl -f http://localhost:3000/ > /dev/null 2>&1; then
    echo "Frontend is down - restarting..."
    docker-compose restart frontend
fi
```

### Troubleshooting

#### Common Issues
1. **Port conflicts**: Check with `netstat -tulpn`
2. **Memory issues**: Monitor with `docker stats`
3. **Database connection**: Check MongoDB logs
4. **SSL certificate**: Verify with `openssl s_client`

#### Log Analysis
```bash
# Search for errors
docker-compose logs | grep ERROR

# Monitor resource usage
docker stats

# Check disk space
df -h
```

### Scaling

#### Horizontal Scaling
- Use load balancer (Nginx, HAProxy)
- Multiple backend instances
- Shared database connection
- Session storage (Redis)

#### Vertical Scaling
- Increase container resources
- Optimize database performance
- Use faster storage (SSD)

---

For production support, contact: devops@wolf-realestate.com