# Essential Docker Commands Reference

## Image Operations

### List and Pull Images
```bash
# List all images on your system
docker images
docker images -a                         # Include intermediate images

# Pull an image from Docker Hub
docker pull ubuntu:latest
docker pull nginx:alpine
docker pull python:3.9
docker pull postgres:13
```

### Build Images
```bash
# Build image from Dockerfile in current directory
docker build -t my-app:1.0 .

# Build with specific Dockerfile
docker build -t my-app:latest -f Dockerfile.prod .

# Build without cache
docker build --no-cache -t my-app:1.0 .
```

### Manage Images
```bash
# Remove an image
docker rmi image_id
docker rmi my-app:1.0

# Remove all unused images
docker image prune

# Remove all images
docker rmi $(docker images -q)

# Tag an image
docker tag old-name:tag new-name:tag

# View image history/layers
docker history image_name
```

## Container Operations

### Run Containers
```bash
# Basic run
docker run nginx

# Run in background (detached)
docker run -d nginx

# Run with name
docker run -d --name my-container nginx

# Run with port mapping
docker run -d -p 8080:80 nginx           # host:container

# Run with volume mounting
docker run -d -v /host/path:/container/path nginx

# Run with environment variables
docker run -d -e VAR=value -e KEY=secret nginx

# Run with interactive terminal
docker run -it ubuntu bash

# Remove container after it stops
docker run --rm ubuntu echo "Hello"

# Combined options
docker run -d -p 8080:80 --name web -v $(pwd):/app nginx
```

### List Containers
```bash
# List running containers
docker ps

# List all containers (including stopped)
docker ps -a

# List only container IDs
docker ps -q

# List with formatting
docker ps --format "table {{.ID}}\t{{.Names}}\t{{.Status}}"
```

### Container Logs
```bash
# View container logs
docker logs container_id

# Follow logs (like tail -f)
docker logs -f container_id

# Show last 100 lines
docker logs --tail 100 container_id

# Show logs with timestamps
docker logs -t container_id
```

### Execute Commands in Containers
```bash
# Open interactive shell
docker exec -it container_id bash
docker exec -it container_id sh          # For Alpine images

# Run single command
docker exec container_id ls -la
docker exec container_id cat /etc/nginx/nginx.conf

# Run as specific user
docker exec -u root container_id whoami
```

### Start/Stop/Restart
```bash
# Stop container (graceful shutdown)
docker stop container_id

# Stop multiple containers
docker stop container1 container2

# Force stop (kill)
docker kill container_id

# Start stopped container
docker start container_id

# Restart container
docker restart container_id

# Pause/unpause container
docker pause container_id
docker unpause container_id
```

### Remove Containers
```bash
# Remove stopped container
docker rm container_id

# Force remove running container
docker rm -f container_id

# Remove multiple containers
docker rm container1 container2 container3

# Remove all stopped containers
docker container prune

# Remove all containers (stopped and running)
docker rm -f $(docker ps -aq)
```

### Inspect Containers
```bash
# View detailed container info (JSON)
docker inspect container_id

# View resource usage
docker stats                             # All containers
docker stats container_id                # Specific container

# View processes in container
docker top container_id

# View container port mappings
docker port container_id
```

### Copy Files
```bash
# Copy from host to container
docker cp file.txt container_id:/path/to/destination
docker cp ./folder container_id:/app/

# Copy from container to host
docker cp container_id:/path/to/file.txt .
docker cp container_id:/app/logs ./logs
```

## Docker Compose Commands

### Start/Stop Services
```bash
# Start all services (detached)
docker-compose up -d

# Start and view logs
docker-compose up

# Start specific service
docker-compose up -d backend

# Stop services (keep containers)
docker-compose stop

# Start stopped services
docker-compose start

# Restart services
docker-compose restart

# Stop and remove containers
docker-compose down

# Stop, remove containers, networks, and volumes
docker-compose down --volumes

# Stop and remove images too
docker-compose down --rmi all
```

### View Status and Logs
```bash
# List all services
docker-compose ps

# View logs for all services
docker-compose logs

# Follow logs
docker-compose logs -f

# Logs for specific service
docker-compose logs backend
docker-compose logs -f frontend

# Last N lines
docker-compose logs --tail=50 backend
```

### Build and Rebuild
```bash
# Build services
docker-compose build

# Build specific service
docker-compose build backend

# Build without cache
docker-compose build --no-cache

# Start with rebuild
docker-compose up -d --build
```

### Execute Commands
```bash
# Run command in running service
docker-compose exec backend sh
docker-compose exec db psql -U postgres

# Run one-off command
docker-compose run backend python script.py

# Run with different entrypoint
docker-compose run --entrypoint /bin/sh backend
```

### Scale Services
```bash
# Run multiple instances of a service
docker-compose up -d --scale backend=3
```

## Network Operations

### List and Inspect Networks
```bash
# List all networks
docker network ls

# Inspect network details
docker network inspect bridge
docker network inspect my-network
```

### Create Networks
```bash
# Create bridge network
docker network create my-network

# Create with specific driver
docker network create --driver bridge my-bridge

# Create with subnet
docker network create --subnet=192.168.0.0/16 my-network
```

### Connect Containers to Networks
```bash
# Connect running container to network
docker network connect my-network container_id

# Disconnect from network
docker network disconnect my-network container_id

# Run container on specific network
docker run -d --network my-network --name web nginx
```

### Remove Networks
```bash
# Remove network
docker network rm my-network

# Remove all unused networks
docker network prune
```

## Volume Operations

### List and Inspect Volumes
```bash
# List all volumes
docker volume ls

# Inspect volume
docker volume inspect my-volume
docker volume inspect postgres_data
```

### Create Volumes
```bash
# Create named volume
docker volume create my-volume

# Create with specific driver
docker volume create --driver local my-volume
```

### Use Volumes
```bash
# Run container with named volume
docker run -d -v my-volume:/data nginx

# Run with bind mount
docker run -d -v $(pwd):/app nginx

# Read-only mount
docker run -d -v my-volume:/data:ro nginx
```

### Remove Volumes
```bash
# Remove volume
docker volume rm my-volume

# Remove all unused volumes
docker volume prune

# Remove all volumes
docker volume rm $(docker volume ls -q)
```

## System Operations

### System Information
```bash
# Show Docker disk usage
docker system df

# Show detailed usage
docker system df -v

# Show system-wide information
docker info

# Show Docker version
docker version
docker --version
```

### Clean Up
```bash
# Remove all unused containers, networks, images
docker system prune

# Include volumes
docker system prune --volumes

# Include all images (not just unused)
docker system prune -a

# Remove everything (be careful!)
docker system prune -a --volumes
```

## Useful Command Combinations

### Stop and Remove All Containers
```bash
docker rm -f $(docker ps -aq)
```

### Remove All Images
```bash
docker rmi $(docker images -q)
```

### Remove Dangling Images
```bash
docker image prune -f
```

### View Logs of Last Created Container
```bash
docker logs $(docker ps -lq)
```

### Connect to Latest Container
```bash
docker exec -it $(docker ps -lq) bash
```

### Complete Cleanup
```bash
docker system prune -a --volumes -f
```

## Quick Reference Table

| Command | Description |
|---------|-------------|
| `docker run` | Create and start container |
| `docker ps` | List running containers |
| `docker ps -a` | List all containers |
| `docker images` | List images |
| `docker build -t name .` | Build image |
| `docker logs container_id` | View logs |
| `docker exec -it container_id bash` | Open shell |
| `docker stop container_id` | Stop container |
| `docker rm container_id` | Remove container |
| `docker rmi image_id` | Remove image |
| `docker-compose up -d` | Start services |
| `docker-compose down` | Stop services |
| `docker-compose logs -f` | View service logs |
| `docker network ls` | List networks |
| `docker volume ls` | List volumes |
| `docker system prune` | Clean up unused resources |

## Pro Tips

1. **Use `.dockerignore`** to exclude files from build context
2. **Tag images** with versions: `my-app:1.0`, `my-app:1.1`
3. **Use `--rm`** for temporary containers
4. **Check logs** when something doesn't work: `docker logs -f`
5. **Name containers** for easy reference: `--name my-container`
6. **Use Alpine images** for smaller size: `nginx:alpine`
7. **Clean regularly** to save disk space: `docker system prune`
8. **Read-only mounts** for security: `:ro`
