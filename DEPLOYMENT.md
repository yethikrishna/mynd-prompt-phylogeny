# Deployment Guide

This guide covers production deployment of MYND Prompt Phylogeny.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Development](#local-development)
3. [Docker Production Deployment](#docker-production-deployment)
4. [Kubernetes Deployment](#kubernetes-deployment)
5. [Cloud Provider Guides](#cloud-provider-guides)
6. [Environment Variables](#environment-variables)
7. [Security Hardening](#security-hardening)
8. [Backup & Recovery](#backup--recovery)
9. [Monitoring & Observability](#monitoring--observability)
10. [Scaling Guide](#scaling-guide)

---

## Prerequisites

### Software Requirements
- Docker 24.0+ & Docker Compose v2
- Node.js 20.x (for development)
- PostgreSQL 16+ (if not using containerized version)
- Redis 7+
- A domain name with DNS control

### Infrastructure Requirements

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| **CPU** | 4 cores | 8+ cores |
| **RAM** | 8 GB | 16+ GB |
| **Storage** | 50 GB SSD | 200+ GB SSD |
| **Network** | 100 Mbps | 1+ Gbps |

---

## Local Development

### Quick Start

```bash
# Clone repository
git clone https://github.com/mynd-ai/mynd-prompt-phylogeny.git
cd mynd-prompt-phylogeny

# Copy environment template
cp .env.example .env

# Start all services
docker-compose up --build
```

### Access Services
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080
- API Docs: http://localhost:8080/documentation
- PostgreSQL: localhost:5432
- Redis: localhost:6379

### Development Workflow

```bash
# Install dependencies
npm install

# Start backend (auto-reload)
npm run dev:backend

# Start frontend (auto-reload)
npm run dev:frontend

# Run tests
npm run test

# Run linting
npm run lint
```

---

## Docker Production Deployment

### 1. Prepare Environment

```bash
# Create production environment file
cp .env.example .env.production

# Edit with production values
nano .env.production
```

**Critical variables to set:**
```env
# Domain configuration
APP_URL=https://your-domain.com
API_URL=https://api.your-domain.com

# Security
NODE_ENV=production
JWT_SECRET=your-very-long-random-secret-key-here
ENCRYPTION_KEY=another-32-byte-random-key-here

# Database passwords
POSTGRES_PASSWORD=strong-postgres-password
REDIS_PASSWORD=strong-redis-password

# OAuth (if using social login)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Stripe (if using billing)
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 2. Production Docker Compose

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  frontend:
    build:
      context: ./frontend
      target: production
    restart: always
    environment:
      - NODE_ENV=production
    ports:
      - "3000:3000"
    depends_on:
      - backend
    networks:
      - app-network

  backend:
    build:
      context: ./backend
      target: production
    restart: always
    environment:
      - NODE_ENV=production
    env_file:
      - .env.production
    ports:
      - "8080:8080"
    depends_on:
      - postgres
      - redis
      - timescaledb
      - chromadb
    networks:
      - app-network

  postgres:
    image: postgres:16-alpine
    restart: always
    environment:
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: mynd
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./infrastructure/postgres/init.sql:/docker-entrypoint-initdb.d/init.sql
    networks:
      - app-network
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    restart: always
    command: redis-server --requirepass ${REDIS_PASSWORD}
    volumes:
      - redis_data:/data
    networks:
      - app-network
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  timescaledb:
    image: timescale/timescaledb:latest-pg16
    restart: always
    environment:
      POSTGRES_PASSWORD: ${TIMESCALE_PASSWORD}
      POSTGRES_DB: mynd_metrics
    volumes:
      - timescale_data:/var/lib/postgresql/data
      - ./infrastructure/timescaledb/init.sql:/docker-entrypoint-initdb.d/init.sql
    networks:
      - app-network

  chromadb:
    image: chromadb/chroma:latest
    restart: always
    volumes:
      - chroma_data:/chroma/chroma
    networks:
      - app-network

  nginx:
    image: nginx:alpine
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./infrastructure/nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./infrastructure/nginx/ssl:/etc/nginx/ssl
      - certbot_data:/var/www/certbot
    depends_on:
      - frontend
      - backend
    networks:
      - app-network

  certbot:
    image: certbot/certbot
    volumes:
      - certbot_data:/var/www/certbot
      - ./infrastructure/nginx/ssl:/etc/letsencrypt
    entrypoint: "/bin/sh -c 'trap exit TERM; while :; do certbot renew; sleep 12h & wait $${!}; done;'"

volumes:
  postgres_data:
  redis_data:
  timescale_data:
  chroma_data:
  certbot_data:

networks:
  app-network:
    driver: bridge
```

### 3. Nginx Configuration

Create `infrastructure/nginx/nginx.conf`:

```nginx
events {}

http {
    upstream frontend {
        server frontend:3000;
    }

    upstream backend {
        server backend:8080;
    }

    server {
        listen 80;
        server_name your-domain.com api.your-domain.com;
        
        location /.well-known/acme-challenge/ {
            root /var/www/certbot;
        }
        
        location / {
            return 301 https://$host$request_uri;
        }
    }

    server {
        listen 443 ssl;
        server_name your-domain.com;

        ssl_certificate /etc/nginx/ssl/live/your-domain.com/fullchain.pem;
        ssl_certificate_key /etc/nginx/ssl/live/your-domain.com/privkey.pem;
        
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers HIGH:!aNULL:!MD5;
        ssl_prefer_server_ciphers on;

        location / {
            proxy_pass http://frontend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
    }

    server {
        listen 443 ssl;
        server_name api.your-domain.com;

        ssl_certificate /etc/nginx/ssl/live/your-domain.com/fullchain.pem;
        ssl_certificate_key /etc/nginx/ssl/live/your-domain.com/privkey.pem;
        
        ssl_protocols TLSv1.2 TLSv1.3;

        # Rate limiting
        limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;

        location / {
            limit_req zone=api burst=20 nodelay;
            proxy_pass http://backend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            
            # CORS
            add_header Access-Control-Allow-Origin *;
            add_header Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS";
            add_header Access-Control-Allow-Headers "Authorization, Content-Type";
        }
    }
}
```

### 4. Start Production Stack

```bash
# Initialize SSL certificates first
docker-compose -f docker-compose.prod.yml run --rm certbot certonly --webroot \
  --webroot-path /var/www/certbot \
  --email your-email@domain.com \
  --agree-tos \
  --no-eff-email \
  -d your-domain.com -d api.your-domain.com

# Start all services
docker-compose -f docker-compose.prod.yml up -d

# Check status
docker-compose -f docker-compose.prod.yml ps

# View logs
docker-compose -f docker-compose.prod.yml logs -f
```

---

## Kubernetes Deployment

### 1. Create Namespace

```bash
kubectl create namespace mynd
```

### 2. PostgreSQL Deployment

```yaml
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: postgres
  namespace: mynd
spec:
  serviceName: postgres
  replicas: 1
  selector:
    matchLabels:
      app: postgres
  template:
    metadata:
      labels:
        app: postgres
    spec:
      containers:
      - name: postgres
        image: postgres:16-alpine
        env:
        - name: POSTGRES_PASSWORD
          valueFrom:
            secretKeyRef:
              name: db-secrets
              key: postgres-password
        - name: POSTGRES_DB
          value: mynd
        ports:
        - containerPort: 5432
        volumeMounts:
        - name: postgres-storage
          mountPath: /var/lib/postgresql/data
        livenessProbe:
          exec:
            command: ["pg_isready", "-U", "postgres"]
          initialDelaySeconds: 30
          periodSeconds: 10
  volumeClaimTemplates:
  - metadata:
      name: postgres-storage
    spec:
      accessModes: ["ReadWriteOnce"]
      resources:
        requests:
          storage: 50Gi
---
apiVersion: v1
kind: Service
metadata:
  name: postgres
  namespace: mynd
spec:
  selector:
    app: postgres
  ports:
  - port: 5432
  clusterIP: None
```

### 3. Backend Deployment

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: backend
  namespace: mynd
spec:
  replicas: 3
  selector:
    matchLabels:
      app: backend
  template:
    metadata:
      labels:
        app: backend
    spec:
      containers:
      - name: backend
        image: mynd-prompt-phylogeny/backend:latest
        envFrom:
        - secretRef:
            name: app-secrets
        - configMapRef:
            name: app-config
        ports:
        - containerPort: 8080
        livenessProbe:
          httpGet:
            path: /health
            port: 8080
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 8080
          initialDelaySeconds: 5
          periodSeconds: 5
        resources:
          requests:
            cpu: "500m"
            memory: "512Mi"
          limits:
            cpu: "2000m"
            memory: "2Gi"
---
apiVersion: v1
kind: Service
metadata:
  name: backend
  namespace: mynd
spec:
  selector:
    app: backend
  ports:
  - port: 8080
  type: ClusterIP
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: backend-hpa
  namespace: mynd
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: backend
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
```

### 4. Apply Manifests

```bash
# Create secrets
kubectl create secret generic db-secrets -n mynd \
  --from-literal=postgres-password=your-strong-password

kubectl create secret generic app-secrets -n mynd \
  --from-literal=jwt-secret=your-jwt-secret \
  --from-literal=encryption-key=your-encryption-key

# Apply deployments
kubectl apply -f k8s/postgres.yaml
kubectl apply -f k8s/redis.yaml
kubectl apply -f k8s/backend.yaml
kubectl apply -f k8s/frontend.yaml

# Apply ingress
kubectl apply -f k8s/ingress.yaml
```

---

## Cloud Provider Guides

### AWS Deployment

#### Using ECS Fargate

```bash
# Create ECS cluster
aws ecs create-cluster --cluster-name mynd-cluster

# Register task definitions
aws ecs register-task-definition --cli-input-json file://aws/backend-task.json
aws ecs register-task-definition --cli-input-json file://aws/frontend-task.json

# Create services
aws ecs create-service --cluster mynd-cluster --service-name backend-service --task-definition backend --desired-count 3
aws ecs create-service --cluster mynd-cluster --service-name frontend-service --task-definition frontend --desired-count 2
```

#### RDS Setup

```bash
# Create PostgreSQL RDS instance
aws rds create-db-instance \
  --db-instance-identifier mynd-db \
  --db-instance-class db.t3.large \
  --engine postgres \
  --engine-version 16 \
  --allocated-storage 100 \
  --master-username postgres \
  --master-user-password your-strong-password \
  --vpc-security-group-ids sg-xxx \
  --db-subnet-group-name default \
  --multi-az \
  --storage-encrypted
```

### GCP Deployment

#### Using Cloud Run

```bash
# Deploy backend
gcloud run deploy backend \
  --image gcr.io/your-project/mynd-backend:latest \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars NODE_ENV=production

# Deploy frontend
gcloud run deploy frontend \
  --image gcr.io/your-project/mynd-frontend:latest \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

#### Cloud SQL

```bash
# Create PostgreSQL instance
gcloud sql instances create mynd-db \
  --database-version POSTGRES_16 \
  --cpu 2 --memory 7680MB \
  --region us-central1 \
  --storage-type SSD \
  --storage-size 100GB
```

### Azure Deployment

#### Using ACI

```bash
# Create container group
az container create \
  --resource-group mynd-rg \
  --name mynd-app \
  --image mynd-prompt-phylogeny/backend:latest \
  --cpu 2 --memory 4 \
  --ports 8080 \
  --environment-variables NODE_ENV=production \
  --secure-environment-variables JWT_SECRET=your-secret
```

---

## Environment Variables

### Complete Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `NODE_ENV` | ✅ | `development` | Environment: production/development/test |
| `APP_URL` | ✅ | - | Frontend URL |
| `API_URL` | ✅ | - | Backend API URL |
| `JWT_SECRET` | ✅ | - | JWT signing key (min 32 chars) |
| `ENCRYPTION_KEY` | ✅ | - | Data encryption key (32 bytes) |
| `DATABASE_URL` | ✅ | - | PostgreSQL connection string |
| `REDIS_URL` | ✅ | - | Redis connection string |
| `TIMESCALE_URL` | ✅ | - | TimescaleDB connection string |
| `CHROMA_URL` | ✅ | - | ChromaDB endpoint |
| `GOOGLE_CLIENT_ID` | - | - | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | - | - | Google OAuth secret |
| `GITHUB_CLIENT_ID` | - | - | GitHub OAuth client ID |
| `GITHUB_CLIENT_SECRET` | - | - | GitHub OAuth secret |
| `STRIPE_SECRET_KEY` | - | - | Stripe API key |
| `STRIPE_WEBHOOK_SECRET` | - | - | Stripe webhook secret |
| `SMTP_HOST` | - | - | Email server host |
| `SMTP_PORT` | - | 587 | Email server port |
| `SMTP_USER` | - | - | SMTP username |
| `SMTP_PASS` | - | - | SMTP password |

---

## Security Hardening

### 1. Network Security

```bash
# Configure UFW firewall
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw enable
```

### 2. Database Security

- **Never expose databases publicly**
- Use VPC peering or private networks
- Enable SSL/TLS for all connections
- Rotate credentials every 90 days
- Enable audit logging

### 3. Application Security

```env
# Enable security headers
HELMET_ENABLED=true
CSP_ENABLED=true

# Set secure cookie flags
COOKIE_SECURE=true
COOKIE_HTTPONLY=true
COOKIE_SAMESITE=strict
```

### 4. Secrets Management

**Never commit secrets to git!** Use:
- AWS Secrets Manager
- GCP Secret Manager
- HashiCorp Vault
- Kubernetes Secrets

---

## Backup & Recovery

### Automated Backups

```bash
# Create backup script
cat > /usr/local/bin/backup.sh << 'EOF'
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups"

# PostgreSQL backup
docker exec mynd-postgres-1 pg_dump -U postgres mynd | gzip > $BACKUP_DIR/mynd_db_$DATE.sql.gz

# Redis backup
docker exec mynd-redis-1 redis-cli BGSAVE
docker cp mynd-redis-1:/data/dump.rdb $BACKUP_DIR/redis_$DATE.rdb

# Upload to S3
aws s3 cp $BACKUP_DIR/ s3://your-backup-bucket/ --recursive --exclude "*" --include "*_$DATE.*"

# Cleanup old backups (keep 30 days)
find $BACKUP_DIR -type f -mtime +30 -delete
EOF

chmod +x /usr/local/bin/backup.sh

# Add to crontab (daily at 2 AM)
echo "0 2 * * * /usr/local/bin/backup.sh >> /var/log/mynd-backup.log 2>&1" | crontab -
```

### Recovery Procedure

```bash
# Restore PostgreSQL
gunzip -c mynd_db_20240115_020000.sql.gz | docker exec -i mynd-postgres-1 psql -U postgres mynd

# Restore Redis
docker cp redis_20240115_020000.rdb mynd-redis-1:/data/dump.rdb
docker restart mynd-redis-1
```

---

## Monitoring & Observability

### Health Checks

All services expose health endpoints:
- `/health` - Liveness check
- `/ready` - Readiness check
- `/metrics` - Prometheus metrics

### Prometheus + Grafana

```yaml
# docker-compose.monitoring.yml
services:
  prometheus:
    image: prom/prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./monitoring/prometheus.yml:/etc/prometheus/prometheus.yml
      - prometheus_data:/prometheus

  grafana:
    image: grafana/grafana
    ports:
      - "3001:3000"
    environment:
      GF_SECURITY_ADMIN_PASSWORD: your-grafana-password
    volumes:
      - grafana_data:/var/lib/grafana
```

### Log Aggregation

Use ELK stack or Loki for centralized logging:
- Application logs
- Database slow query logs
- Access logs
- Error logs

---

## Scaling Guide

### Horizontal Scaling

| Component | Scaling Strategy |
|-----------|------------------|
| **Frontend** | Stateless - add more instances behind load balancer |
| **Backend** | Stateless - add more instances, use HPA |
| **Workers** | Scale based on queue depth |
| **PostgreSQL** | Read replicas for read-heavy workloads |
| **Redis** | Cluster mode for high throughput |
| **ChromaDB** | Distributed deployment with replication |

### Performance Optimizations

1. **Database Indexing**: Ensure all query patterns have proper indexes
2. **Caching Strategy**: Cache frequent queries in Redis (TTL: 5-15 minutes)
3. **Connection Pooling**: Use PgBouncer for PostgreSQL
4. **Batch Processing**: Process embedding generation in batches
5. **CDN**: Serve static assets through Cloudflare/CloudFront

---

## Support

For deployment assistance:
- Email: devops@mynd-phylogeny.com
- Enterprise customers: Contact your customer success manager

---

*Last updated: January 2024*
