# Demo 2: Frontend + Backend with Docker Compose

This demo shows two containers working together:
- **Frontend**: Nginx serving a static HTML page
- **Backend**: Python Flask API

## What You'll Learn
- Running multiple containers together
- Container networking
- Using Docker Compose
- Frontend-Backend communication
- CORS (Cross-Origin Resource Sharing)

## Architecture

```
┌─────────────────┐         ┌─────────────────┐
│   Frontend      │  HTTP   │    Backend      │
│  (Nginx:8080)   │────────▶│  (Flask:5000)   │
│                 │         │                 │
└─────────────────┘         └─────────────────┘
```

## Files Structure

```
3-Demo2-Frontend-Backend/
├── docker-compose.yml          # Orchestrates both services
├── frontend/
│   └── index.html             # Web interface
└── backend/
    ├── Dockerfile             # Backend image definition
    ├── app.py                 # Flask API
    └── requirements.txt       # Python dependencies
```

## Steps to Run

### 1. Start All Services
```bash
cd 3-Demo2-Frontend-Backend
docker-compose up -d
```

This will:
- Build the backend image from Dockerfile
- Pull nginx:alpine image
- Start both containers
- Create a network for them to communicate

### 2. Check Status
```bash
docker-compose ps
```

You should see both containers running.

### 3. View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs backend
docker-compose logs frontend
```

### 4. Access the Application

**Frontend**: Open http://localhost:8080 in your browser
- You'll see a UI with buttons to call the backend API

**Backend API** (direct access): http://localhost:5000
- Test endpoints:
  - http://localhost:5000/
  - http://localhost:5000/api/users
  - http://localhost:5000/api/time
  - http://localhost:5000/api/health

### 5. Test the Integration
- Click the buttons on the frontend page
- Watch the frontend call the backend API
- See real-time responses displayed

### 6. Stop All Services
```bash
docker-compose down
```

## Docker Compose Explained

```yaml
version: '3.8'

services:
  frontend:
    image: nginx:alpine        # Uses pre-built nginx image
    ports:
      - "8080:80"             # Map port 8080 on host to 80 in container
    volumes:
      - ./frontend:/usr/share/nginx/html  # Mount local files
    depends_on:
      - backend               # Start after backend

  backend:
    build: ./backend          # Build from Dockerfile in backend/
    ports:
      - "5000:5000"
    networks:
      - demo-network          # Both services on same network

networks:
  demo-network:               # Custom network for inter-container communication
```

## Key Concepts

### Service Communication
- Both containers are on the same `demo-network`
- They can communicate using service names as hostnames
- Frontend accesses backend at `http://backend:5000` (from inside containers)
- From browser, we access `http://localhost:5000` (from host machine)

### Volume Mounting
- Frontend files are mounted from `./frontend` to container
- Backend files are mounted for live development
- Changes to files are reflected without rebuilding

### Port Mapping
- Frontend: `8080:80` - access at localhost:8080
- Backend: `5000:5000` - access at localhost:5000

## Troubleshooting

**Frontend can't connect to backend:**
- Check both containers are running: `docker-compose ps`
- Check backend is accessible: `curl http://localhost:5000`
- Check browser console for CORS errors

**Port already in use:**
```bash
# Change ports in docker-compose.yml
# For example: "8081:80" instead of "8080:80"
```

**See container logs:**
```bash
docker-compose logs -f backend
```

## Useful Commands

```bash
# Rebuild services after code changes
docker-compose up -d --build

# Stop services without removing
docker-compose stop

# Start stopped services
docker-compose start

# Remove everything including networks
docker-compose down --volumes

# Execute command in running container
docker-compose exec backend sh
```
