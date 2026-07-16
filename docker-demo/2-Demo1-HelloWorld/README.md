# Demo 1: Hello World Container

A simple Python Flask application that demonstrates basic Docker containerization.

## What You'll Learn
- How to write a basic Dockerfile
- Building a Docker image
- Running a container from an image
- Port mapping between host and container
- Viewing container logs

## Files
- `app.py` - Simple Flask web application
- `Dockerfile` - Instructions to build the Docker image
- `requirements.txt` - Python dependencies

## Steps to Run

### 1. Build the Docker Image
```bash
docker build -t hello-docker:1.0 .
```

### 2. Verify Image Created
```bash
docker images
```

### 3. Run the Container
```bash
docker run -d -p 5000:5000 --name hello-app hello-docker:1.0
```

### 4. Check Container is Running
```bash
docker ps
```

### 5. View Logs
```bash
docker logs hello-app
```

### 6. Access the Application
Open your browser and go to: **http://localhost:5000**

### 7. Stop and Remove Container
```bash
docker stop hello-app
docker rm hello-app
```

## Dockerfile Explained

```dockerfile
FROM python:3.9-slim          # Base image (lightweight Python)
WORKDIR /app                  # Set working directory inside container
COPY requirements.txt .       # Copy dependency file
RUN pip install -r requirements.txt  # Install dependencies
COPY app.py .                 # Copy application code
EXPOSE 5000                   # Document which port app uses
CMD ["python", "app.py"]      # Command to run when container starts
```

## Key Concepts
- **Image**: Blueprint created from Dockerfile
- **Container**: Running instance of the image
- **Port Mapping**: `-p 5000:5000` maps host port 5000 to container port 5000
- **Detached Mode**: `-d` flag runs container in background
