# Docker Best Practices

## 1. Dockerfile Best Practices

### Use Official Base Images
```dockerfile
# Good
FROM python:3.9-slim

# Avoid
FROM ubuntu:20.04
RUN apt-get update && apt-get install python3 python3-pip
```

### Minimize Layers
```dockerfile
# Not ideal (creates 2 layers)
RUN apt-get update
RUN apt-get install -y curl wget

# Better (creates 1 layer)
RUN apt-get update && apt-get install -y curl wget
```

### Clean Up After Installation
```dockerfile
# Remove package manager cache
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*
```

### Order Commands by Change Frequency
```dockerfile
# Place frequently changed items at the end
FROM python:3.9
WORKDIR /app

# Dependencies change rarely
COPY requirements.txt .
RUN pip install -r requirements.txt

# Code changes frequently
COPY . .

CMD ["python", "app.py"]
```

### Don't Run as Root
```dockerfile
RUN useradd -m appuser
USER appuser
```

## 2. Docker Compose Best Practices

### Use Service Names for Communication
```yaml
services:
  app:
    environment:
      DATABASE_URL: postgresql://user:pass@db:5432/mydb
  db:
    image: postgres:13
```

### Set Resource Limits
```yaml
services:
  web:
    image: myapp
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
```

### Use Health Checks
```yaml
services:
  db:
    image: postgres:13
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U user"]
      interval: 10s
      timeout: 5s
      retries: 5
```

## 3. Security Best Practices

### Scan Images for Vulnerabilities
```bash
docker scan myapp:1.0
```

### Use `.dockerignore`
```
.git
node_modules
__pycache__
.env
.DS_Store
```

### Never Commit Secrets
```dockerfile
# Use build args or environment variables
ARG SECRET_KEY=default
ENV SECRET_KEY=$SECRET_KEY
```

### Use Read-Only Root Filesystem (when possible)
```dockerfile
RUN chmod -R u+w /tmp /var/tmp
```

## 4. Performance Best Practices

### Use Multi-Stage Builds
```dockerfile
# Build stage
FROM node:16 as builder
WORKDIR /app
COPY . .
RUN npm install && npm run build

# Production stage
FROM node:16-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
CMD ["node", "dist/index.js"]
```

### Use Lightweight Base Images
```dockerfile
# Prefer slim/alpine versions
FROM python:3.9-alpine    # 50MB
FROM python:3.9-slim      # 100MB
FROM python:3.9           # 900MB
```

### Cache Layers Effectively
```dockerfile
# Put stable, large dependencies first
COPY requirements.txt .
RUN pip install -r requirements.txt

# Frequently changing code last
COPY . .
```

## 5. Network Best Practices

### Use Custom Networks
```yaml
networks:
  app-network:
    driver: bridge

services:
  web:
    networks:
      - app-network
```

### Expose Only Required Ports
```dockerfile
# Only expose necessary ports
EXPOSE 8080
# Not: EXPOSE 3306 (database)
```

## 6. Logging Best Practices

### Application Logs to STDOUT
```python
# Python
import sys
print("Log message", file=sys.stdout)

# Node.js
console.log("Log message")
```

### View Logs
```bash
docker logs -f container_id      # Follow logs
docker logs --tail 100 container_id  # Last 100 lines
docker logs --since 5m container_id  # Last 5 minutes
```

## 7. Development vs Production

### Development
```dockerfile
FROM python:3.9
WORKDIR /app
COPY . .
RUN pip install -r requirements.txt
CMD ["python", "-m", "flask", "run", "--host=0.0.0.0"]
```

### Production
```dockerfile
FROM python:3.9-alpine
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt && rm -rf ~/.cache
COPY . .
USER appuser
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:8000", "app:app"]
```

## 8. Common Pitfalls to Avoid

| ❌ Don't | ✅ Do |
|---------|------|
| Run as root | Create non-root user |
| Large base images | Use slim/alpine |
| One layer per command | Combine RUN commands |
| No health checks | Add health checks |
| Store secrets in image | Use environment variables |
| Commit build artifacts | Use multi-stage builds |
| Ignore .dockerignore | Reduce image size |

---

**Remember:** The best Dockerfile is one that's secure, fast to build, small in size, and easy to maintain.
