# Demo 3: Full Stack Application (Frontend + Backend + Database)

Complete three-tier application demonstrating real-world Docker usage:
- **Frontend**: Nginx serving interactive web interface
- **Backend**: Python Flask REST API
- **Database**: PostgreSQL with persistent storage

## What You'll Learn
- Multi-container orchestration with Docker Compose
- Database integration and persistence
- Container dependencies and health checks
- Volume management for data persistence
- Full stack application deployment
- RESTful API with CRUD operations

## Architecture

```
┌──────────────────────┐
│   Frontend (Nginx)   │
│     Port: 8080       │
└──────────┬───────────┘
           │ HTTP Requests
           ▼
┌──────────────────────┐
│  Backend (Flask)     │
│     Port: 5000       │
└──────────┬───────────┘
           │ SQL Queries
           ▼
┌──────────────────────┐
│ Database (PostgreSQL)│
│     Port: 5432       │
│  + Persistent Volume │
└──────────────────────┘
```

## Files Structure

```
4-Demo3-Full-Stack/
├── docker-compose.yml        # Orchestrates all 3 services
├── frontend/
│   └── index.html           # Interactive web UI
└── backend/
    ├── Dockerfile           # Backend container image
    ├── app.py               # Flask API with DB operations
    └── requirements.txt     # Dependencies (Flask, psycopg2)
```

## Steps to Run

### 1. Start All Services
```bash
cd 4-Demo3-Full-Stack
docker-compose up -d
```

This will:
- Pull PostgreSQL image
- Build backend image with PostgreSQL drivers
- Start database container first (with health check)
- Start backend after database is ready
- Start frontend last
- Create persistent volume for database data
- Create network for inter-container communication

### 2. Watch the Startup
```bash
# View logs as containers start
docker-compose logs -f

# Or watch specific service
docker-compose logs -f backend
```

You should see:
- Database initializing
- Backend connecting to database
- Table creation messages
- All services ready

### 3. Check All Containers
```bash
docker-compose ps
```

All three containers should show "Up" status.

### 4. Access the Application

**Frontend UI**: http://localhost:8080
- Interactive web interface
- Student management system
- Real-time API calls
- Database operations

**Backend API**: http://localhost:5000
- Direct API access
- Test endpoints:
  - `GET http://localhost:5000/` - API info
  - `GET http://localhost:5000/api/health` - Health check
  - `GET http://localhost:5000/api/students` - List students
  - `POST http://localhost:5000/api/students` - Add student
  - `GET http://localhost:5000/api/stats` - Database statistics

**Database**: localhost:5432
- Connect using any PostgreSQL client
- Credentials: postgres / postgres123
- Database: college_db

### 5. Test the Application

1. **Check System Health**:
   - Click "Check Backend Health"
   - Click "Check Database Connection"
   - Verify all green status

2. **Add Students**:
   - Enter name, email, and course
   - Click "Add Student"
   - See the student added to the list

3. **View Students**:
   - Click "View All Students"
   - See all students from database in a table

4. **Test Persistence**:
   ```bash
   # Stop all containers
   docker-compose down
   
   # Start again
   docker-compose up -d
   ```
   - Visit http://localhost:8080
   - Your students are still there! (Data persisted in volume)

### 6. View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs backend
docker-compose logs db

# Last 50 lines
docker-compose logs --tail=50 backend
```

### 7. Access Database Directly
```bash
# Access PostgreSQL shell
docker-compose exec db psql -U postgres -d college_db

# Then run SQL commands:
# \dt                          -- List tables
# SELECT * FROM students;      -- View all students
# \q                           -- Quit
```

### 8. Stop All Services
```bash
# Stop but keep data
docker-compose stop

# Stop and remove containers (keeps volume/data)
docker-compose down

# Stop, remove containers AND delete data
docker-compose down --volumes
```

## Docker Compose Configuration Explained

```yaml
version: '3.8'

services:
  frontend:
    image: nginx:alpine              # Lightweight nginx
    ports:
      - "8080:80"
    volumes:
      - ./frontend:/usr/share/nginx/html:ro  # Read-only mount
    depends_on:
      - backend                      # Start after backend

  backend:
    build: ./backend                 # Build from Dockerfile
    ports:
      - "5000:5000"
    depends_on:
      db:
        condition: service_healthy   # Wait for DB health check
    restart: on-failure              # Auto-restart if crashes
    environment:
      - FLASK_ENV=development

  db:
    image: postgres:13-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=postgres123
      - POSTGRES_DB=college_db
    volumes:
      - postgres_data:/var/lib/postgresql/data  # Persistent storage
    healthcheck:                     # Health check configuration
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      timeout: 5s
      retries: 5

volumes:
  postgres_data:                     # Named volume for persistence
```

## Key Concepts

### 1. Service Dependencies
- `depends_on` ensures correct startup order
- `service_healthy` waits for health check to pass
- Backend waits for database to be ready

### 2. Health Checks
- Database has health check: `pg_isready`
- Ensures database is accepting connections
- Backend only starts when database is healthy

### 3. Data Persistence
- Named volume `postgres_data` stores database files
- Survives container restarts/deletions
- Only removed with `docker-compose down --volumes`

### 4. Container Networking
- All services on `fullstack-network`
- Backend accesses database at `db:5432` (service name as hostname)
- Frontend calls backend at `localhost:5000` (from browser/host)

### 5. Environment Variables
- Configure services without changing code
- Database credentials passed via environment
- Flask debug mode controlled via env vars

## API Endpoints Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API information |
| GET | `/api/health` | Backend health status |
| GET | `/api/db-status` | Database connection status |
| GET | `/api/students` | List all students |
| POST | `/api/students` | Add new student |
| DELETE | `/api/students/<id>` | Delete specific student |
| DELETE | `/api/students` | Delete all students |
| GET | `/api/stats` | Database statistics |

## Troubleshooting

### Backend can't connect to database
```bash
# Check database is running and healthy
docker-compose ps

# Check database logs
docker-compose logs db

# Restart services
docker-compose restart
```

### Port already in use
```bash
# Change port in docker-compose.yml
# Example: "8081:80" instead of "8080:80"

# Or find and kill process using the port
netstat -ano | findstr :8080  # Windows
lsof -i :8080                 # Mac/Linux
```

### Data not persisting
```bash
# Check volume exists
docker volume ls

# Inspect volume
docker volume inspect demo3_postgres_data

# Don't use --volumes flag when stopping
docker-compose down  # Good - keeps data
docker-compose down --volumes  # Bad - deletes data
```

### Frontend can't reach backend
- Check CORS is enabled in backend
- Verify both containers are on same network
- Check backend logs for errors
- Try accessing backend directly at http://localhost:5000

## Useful Commands

```bash
# Rebuild after code changes
docker-compose up -d --build

# Scale a service (create multiple instances)
docker-compose up -d --scale backend=3

# Execute command in running container
docker-compose exec backend sh
docker-compose exec db psql -U postgres

# View resource usage
docker stats

# Remove everything including volumes
docker-compose down --volumes --rmi all
```

## Learning Points

✅ **Service Orchestration**: Docker Compose manages multiple containers as one application
✅ **Database Integration**: Backend connects to PostgreSQL using service names
✅ **Data Persistence**: Volumes ensure data survives container lifecycle
✅ **Health Checks**: Ensure dependent services are ready before starting
✅ **Networking**: Containers communicate over custom bridge network
✅ **Environment Configuration**: Use env vars for flexible configuration
✅ **Real-world Architecture**: Three-tier application structure
✅ **API Design**: RESTful endpoints for CRUD operations

This demo represents a production-like setup that you'd use in real projects!
