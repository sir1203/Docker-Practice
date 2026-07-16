# Docker Cheat Sheets - Printable Quick References

Print these cheat sheets and keep them handy during the demo session!

---

## 📋 **Cheat Sheet 1: Essential Commands**

### Container Management
```
docker run                    Start a new container
docker ps                     List running containers
docker ps -a                  List all containers (including stopped)
docker stop CONTAINER         Stop a container
docker start CONTAINER        Start a stopped container
docker restart CONTAINER      Restart a container
docker rm CONTAINER           Remove a container
docker rm -f CONTAINER        Force remove running container
```

### Viewing Information
```
docker logs CONTAINER         View container logs
docker logs -f CONTAINER      Follow logs (live stream)
docker top CONTAINER          View running processes
docker stats CONTAINER        View resource usage
docker inspect CONTAINER      Detailed container info
docker port CONTAINER         Show port mappings
```

### Executing Commands
```
docker exec CONTAINER CMD     Run command in container
docker exec -it CONTAINER sh  Open shell in container
docker attach CONTAINER       Attach to container terminal
docker cp HOST_PATH CONTAINER_PATH  Copy to container
```

---

## 🖼️ **Cheat Sheet 2: Image Management**

### Building & Pulling
```
docker build -t NAME:TAG .    Build image from Dockerfile
docker pull IMAGE_NAME        Download image from Hub
docker push IMAGE_NAME        Upload image to Hub
docker images                 List all images
docker history IMAGE          View image layers
```

### Removing & Tagging
```
docker rmi IMAGE_ID           Remove image
docker tag OLD_NAME NEW_NAME  Tag an image
docker image prune            Remove unused images
docker rmi $(docker images -q) Remove all images
```

### Inspecting
```
docker image inspect IMAGE    Detailed image info
docker image ls -a            List all images
docker system df              Disk usage
```

---

## 🗂️ **Cheat Sheet 3: Docker Compose**

### Basic Commands
```
docker-compose up             Start services
docker-compose up -d          Start in background
docker-compose down           Stop and remove
docker-compose ps             List services
docker-compose logs -f        Follow logs
```

### Service Management
```
docker-compose start          Start stopped services
docker-compose stop           Stop running services
docker-compose restart        Restart services
docker-compose build          Build images
docker-compose up -d --build  Rebuild and start
docker-compose scale web=3    Run 3 instances of 'web'
```

### Execution
```
docker-compose exec SERVICE sh     Open shell in service
docker-compose exec SERVICE CMD    Run command in service
docker-compose run SERVICE CMD     Run one-off command
docker-compose config             Validate compose file
```

---

## 🌐 **Cheat Sheet 4: Networking**

### Networks
```
docker network ls              List networks
docker network create NAME     Create network
docker network rm NAME         Remove network
docker network inspect NAME    Network details
docker network connect NET CONTAINER  Connect container
docker network disconnect NET CONTAINER  Disconnect
```

### Port Mapping
```
-p 8080:80                Port 8080 (host) → 80 (container)
-p 0.0.0.0:8080:80       All interfaces
-p 127.0.0.1:8080:80     Localhost only
```

---

## 💾 **Cheat Sheet 5: Volumes & Storage**

### Volumes
```
docker volume ls              List volumes
docker volume create NAME     Create volume
docker volume inspect NAME    Volume details
docker volume rm NAME         Remove volume
docker volume prune           Remove unused volumes
```

### Volume Mounts
```
-v VOLUME_NAME:/path          Mount named volume
-v $(pwd):/app                Mount current directory
-v /data:/app:ro              Read-only mount
```

---

## 🧹 **Cheat Sheet 6: Cleanup**

### Remove Resources
```
docker container prune        Remove stopped containers
docker image prune -a         Remove all unused images
docker network prune          Remove unused networks
docker volume prune           Remove unused volumes
docker system prune           Remove all unused resources
docker system prune -a --volumes  Remove everything
```

### Forceful Cleanup
```
docker stop $(docker ps -aq)           Stop all containers
docker rm $(docker ps -aq)             Remove all containers
docker rmi $(docker images -q)         Remove all images
```

---

## 🔧 **Cheat Sheet 7: Flags & Options**

### Common Run Flags
```
-d                    Detached mode (background)
-it                   Interactive + terminal
-p HOST:CONTAINER     Port mapping
-v HOST:CONTAINER     Volume mount
--name NAME           Container name
-e KEY=VALUE          Environment variable
--net NETWORK         Connect to network
--link SERVICE        Link to another container
--depends-on SERVICE  Dependency (compose)
--cpus NUMBER         CPU limit
--memory SIZE         Memory limit
--restart POLICY      Restart policy (always, no, on-failure)
```

---

## 📊 **Cheat Sheet 8: Common Patterns**

### Run Container with Everything
```
docker run -d \
  --name web \
  -p 8080:80 \
  -v data:/app/data \
  -e DATABASE_URL=postgres://... \
  --cpus 1 \
  --memory 512m \
  --restart always \
  my-app:1.0
```

### Docker Compose Template
```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "5000:5000"
    volumes:
      - .:/app
    environment:
      - DEBUG=True
  db:
    image: postgres:13
    environment:
      - POSTGRES_PASSWORD=secret
    volumes:
      - db_data:/var/lib/postgresql/data

volumes:
  db_data:
```

### Health Check
```dockerfile
HEALTHCHECK --interval=30s --timeout=10s \
  CMD curl -f http://localhost/ || exit 1
```

---

## 🆘 **Cheat Sheet 9: Troubleshooting**

### Debug Techniques
```
# Check if container is running
docker ps

# See what went wrong
docker logs CONTAINER

# Inspect details
docker inspect CONTAINER

# Top processes in container
docker top CONTAINER

# Resource usage
docker stats CONTAINER

# Get shell access
docker exec -it CONTAINER sh

# Check port is accessible
curl http://localhost:5000
or
netstat -ano | findstr :5000
```

### Common Issues
```
Port already in use?
  netstat -ano | findstr :PORT
  docker stop $(docker ps -q)

Container exits immediately?
  docker logs CONTAINER

Can't connect to service?
  docker-compose ps
  docker-compose logs SERVICE

Permission denied?
  Add your user to docker group
  Or use: sudo docker COMMAND

Slow performance?
  Increase Docker resources
  docker system prune -a
```

---

## 🎓 **Cheat Sheet 10: Learning Paths**

### Beginner
```
1. docker --version                Test installation
2. docker ps                        List containers
3. docker images                    List images
4. docker pull ubuntu               Download image
5. docker run -it ubuntu bash       Run and interact
6. docker run -d nginx              Run in background
7. docker logs CONTAINER            View output
8. docker stop CONTAINER            Stop it
```

### Intermediate
```
1. Create Dockerfile
2. docker build -t app:1.0 .        Build image
3. docker run -p 8080:80 app:1.0   Map ports
4. docker exec -it CONTAINER sh    Work inside
5. docker-compose up               Multiple services
6. docker-compose logs -f          Monitor
```

### Advanced
```
1. Multi-stage builds              Optimize size
2. Volume management               Data persistence
3. Health checks                   Reliability
4. Custom networks                 Service communication
5. Compose environment files       Configuration
6. Docker registry setup           Private images
7. Container orchestration         Kubernetes basics
```

---

## 📖 **Cheat Sheet 11: Key Concepts**

### Image vs Container
```
IMAGE               CONTAINER
─────────────────   ──────────────────────
Blueprint           Running instance
Stored on disk      Lives in memory
Can be reused       Temporary or persistent
docker images       docker ps
```

### Layers & Caching
```
FROM python:3.9     Layer 1 (cached)
WORKDIR /app        Layer 2 (cached)
COPY req.txt .      Layer 3 (cached if unchanged)
RUN pip install     Layer 4 (rebuilt if changed)
COPY app.py .       Layer 5 (rebuilt if changed)
```

### Port Mapping
```
-p 8080:80
├─ 8080 = Host machine port
└─ 80 = Container internal port

Browser → http://localhost:8080 
   ↓ (forwards to)
Container http://127.0.0.1:80
```

---

## 🚀 **Cheat Sheet 12: Demo Quick Reference**

### Demo 1: Hello World
```
cd 2-Demo1-HelloWorld
docker build -t hello-docker:1.0 .
docker run -d -p 5000:5000 --name hello-app hello-docker:1.0
# Visit http://localhost:5000
docker stop hello-app && docker rm hello-app
```

### Demo 2: Frontend + Backend
```
cd 3-Demo2-Frontend-Backend
docker-compose up -d
docker-compose ps
docker-compose logs -f
# Visit http://localhost:8080
docker-compose down
```

### Demo 3: Full Stack + Database
```
cd 4-Demo3-Full-Stack
docker-compose up -d
docker-compose ps
docker-compose exec db psql -U postgres -d college_db
# SELECT * FROM students;
# \q
docker-compose down --volumes
```

---

## 📋 **Print-Friendly Card**

Cut this out and keep in your pocket!

```
╔════════════════════════════════════════╗
║   DOCKER QUICK COMMANDS                ║
╠════════════════════════════════════════╣
║ docker ps                 - List containers │
║ docker images             - List images     │
║ docker run -d -p P:P IMG  - Run container  │
║ docker logs CONTAINER     - View logs       │
║ docker stop CONTAINER     - Stop container  │
║ docker build -t NAME .    - Build image     │
║ docker-compose up -d      - Start services │
║ docker-compose down       - Stop services  │
║ docker exec -it C sh      - Shell in container
║ docker logs -f CONTAINER  - Follow logs    │
║ docker ps -a              - All containers │
║ docker rm CONTAINER       - Remove container
║ docker rmi IMAGE          - Remove image    │
║ docker system prune       - Clean up        │
╚════════════════════════════════════════╝
```

---

**Print these pages and have them ready during the demo session!** 🖨️🐳
