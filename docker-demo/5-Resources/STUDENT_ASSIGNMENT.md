# Docker Student Assignment

After completing the Docker demo session, students should complete this assignment to reinforce their learning.

## Assignment: Containerize Your Own Python App

### 📋 **Objective**

Create a simple Python Flask application and containerize it using Docker. This assignment mirrors what you saw in Demo 1 but with your own code.

### 🎯 **Learning Outcomes**

By completing this assignment, you will:
- ✅ Write a basic Dockerfile
- ✅ Build a Docker image
- ✅ Run a container from your image
- ✅ Debug Docker issues using logs
- ✅ Clean up Docker resources

---

## 📝 **Part 1: Create Your Flask Application (20 minutes)**

### Step 1: Create a directory
```powershell
mkdir my-docker-app
cd my-docker-app
```

### Step 2: Create `app.py`
```python
from flask import Flask, jsonify, request
from datetime import datetime

app = Flask(__name__)

# Store names in memory
visitors = []

@app.route('/')
def home():
    return jsonify({
        "message": "Welcome to My Docker App!",
        "student_app": True,
        "current_time": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    })

@app.route('/api/visitors', methods=['GET'])
def get_visitors():
    return jsonify({
        "visitors": visitors,
        "count": len(visitors)
    })

@app.route('/api/visitors', methods=['POST'])
def add_visitor():
    data = request.get_json()
    name = data.get('name', 'Anonymous')
    visitors.append({
        "name": name,
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    })
    return jsonify({
        "message": f"Welcome {name}!",
        "total_visitors": len(visitors)
    }), 201

@app.route('/api/hello')
def hello():
    name = request.args.get('name', 'Friend')
    return jsonify({
        "greeting": f"Hello, {name}!",
        "message": "You successfully called the API!"
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
```

### Step 3: Create `requirements.txt`
```
Flask==2.3.0
```

---

## 🐋 **Part 2: Create Your Dockerfile (10 minutes)**

### Step 1: Create `Dockerfile`
```dockerfile
# Use Python 3.9 slim image
FROM python:3.9-slim

# Set working directory
WORKDIR /app

# Copy requirements
COPY requirements.txt .

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY app.py .

# Expose port
EXPOSE 5000

# Run the application
CMD ["python", "app.py"]
```

### Step 2: Explanation
- **FROM**: Start with a Python image
- **WORKDIR**: Create app directory inside container
- **COPY**: Copy files from host to container
- **RUN**: Execute command during build
- **EXPOSE**: Document which port the app uses
- **CMD**: Command to run when container starts

---

## 🔨 **Part 3: Build and Run (15 minutes)**

### Step 1: Build the image
```powershell
docker build -t my-app:1.0 .
```

Expected output:
```
[+] Building 15.3s (10/10) FINISHED
=> [internal] load build definition from Dockerfile
=> => transferring dockerfile: 431B
...
=> Successfully tagged my-app:1.0
```

### Step 2: Verify image was created
```powershell
docker images my-app
```

Expected output:
```
REPOSITORY   TAG       IMAGE ID      CREATED        SIZE
my-app       1.0       abc123def456  5 seconds ago   150MB
```

### Step 3: Run the container
```powershell
docker run -d -p 5000:5000 --name my-container my-app:1.0
```

### Step 4: Check it's running
```powershell
docker ps
```

Expected output:
```
CONTAINER ID   IMAGE      COMMAND           CREATED         STATUS
abc123def456   my-app:1.0 "python app.py"   10 seconds ago  Up 9 seconds
```

### Step 5: View logs
```powershell
docker logs my-container
```

Expected output:
```
 * Running on http://0.0.0.0:5000
```

---

## 🧪 **Part 4: Test Your Application (15 minutes)**

### Step 1: Test the home endpoint
**URL**: http://localhost:5000
or use curl:
```powershell
curl http://localhost:5000
```

Expected response:
```json
{
  "message": "Welcome to My Docker App!",
  "student_app": true,
  "current_time": "2026-02-14 10:30:45"
}
```

### Step 2: Get visitors list
```powershell
curl http://localhost:5000/api/visitors
```

Expected response:
```json
{
  "visitors": [],
  "count": 0
}
```

### Step 3: Add a visitor
```powershell
curl -X POST http://localhost:5000/api/visitors `
  -H "Content-Type: application/json" `
  -d '{"name":"Your Name"}'
```

Expected response:
```json
{
  "message": "Welcome Your Name!",
  "total_visitors": 1
}
```

### Step 4: Say hello
```powershell
curl "http://localhost:5000/api/hello?name=Docker"
```

Expected response:
```json
{
  "greeting": "Hello, Docker!",
  "message": "You successfully called the API!"
}
```

---

## 🧹 **Part 5: Cleanup (5 minutes)**

### Step 1: Stop the container
```powershell
docker stop my-container
```

### Step 2: Remove the container
```powershell
docker rm my-container
```

### Step 3: Remove the image
```powershell
docker rmi my-app:1.0
```

### Step 4: Verify cleanup
```powershell
docker ps -a
docker images
```

Both should not show your app anymore.

---

## 🎯 **Challenge Tasks (Optional)**

### Challenge 1: Add More Endpoints
Add these endpoints to your `app.py`:
- `GET /api/status` - Returns app status and uptime
- `GET /api/version` - Returns app version
- `POST /api/message` - Stores messages

### Challenge 2: Use Docker Compose
Create a `docker-compose.yml` that:
- Runs your app in one service
- Adds a Redis service for caching
- Sets up environment variables

### Challenge 3: Multi-stage Build
Optimize your Dockerfile using multi-stage builds to reduce image size:
```dockerfile
# Build stage
FROM python:3.9 as builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --user -r requirements.txt

# Runtime stage
FROM python:3.9-slim
WORKDIR /app
COPY --from=builder /root/.local /root/.local
COPY app.py .
ENV PATH=/root/.local/bin:$PATH
CMD ["python", "app.py"]
```

### Challenge 4: Add Health Check
Add a health check to your Dockerfile:
```dockerfile
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:5000/ || exit 1
```

---

## 📊 **Grading Rubric**

| Criteria | Points | Achieved |
|----------|--------|----------|
| Flask app works locally | 10 | ☐ |
| Dockerfile is correct | 15 | ☐ |
| Image builds without errors | 15 | ☐ |
| Container runs successfully | 15 | ☐ |
| API endpoints respond correctly | 20 | ☐ |
| Logs show expected output | 10 | ☐ |
| Cleanup commands executed | 5 | ☐ |
| **Total** | **90** | |
| Challenge task(s) completed | +10 | ☐ |

---

## ✅ **Submission Checklist**

Before submitting, verify:
- [ ] Flask app runs locally without Docker
- [ ] Dockerfile has all required instructions
- [ ] Docker image builds successfully
- [ ] Container starts and runs without errors
- [ ] All API endpoints respond correctly
- [ ] Logs show the Flask server running
- [ ] Container stops and removes cleanly
- [ ] Screenshots or logs of successful test

---

## 🆘 **Troubleshooting**

### "Port 5000 already in use"
```powershell
# Use a different port
docker run -d -p 5001:5000 --name my-container my-app:1.0
# Then access at http://localhost:5001
```

### "ModuleNotFoundError: No module named 'flask'"
```powershell
# Make sure requirements.txt is copied and installed
# Check your Dockerfile has:
# COPY requirements.txt .
# RUN pip install --no-cache-dir -r requirements.txt
```

### "Container exits immediately"
```powershell
# Check the logs
docker logs my-container
```

### "curl command not found"
```powershell
# Use PowerShell's Invoke-WebRequest instead
Invoke-WebRequest -Uri http://localhost:5000
```

---

## 📚 **Resources**

- [Docker Documentation](https://docs.docker.com)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [Python Docker Best Practices](https://docs.docker.com/language/python/build-images/)
- [How to use curl in PowerShell](https://docs.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/invoke-webrequest)

---

## 🚀 **Next Steps**

After completing this assignment:
1. Try containerizing a more complex application
2. Add a database to your Docker app
3. Create a docker-compose file with multiple services
4. Push your image to Docker Hub
5. Learn about Kubernetes for orchestration

---

**Happy Coding! 🐳**

---

## 📝 **Submission Template**

**Student Name**: _______________  
**Date**: _______________  
**Application Name**: _______________

**What worked well**:
(Your answer)

**What was challenging**:
(Your answer)

**Additional features added** (optional):
(Your answer)

**Time spent**: _____ minutes

**Please attach**:
- [ ] Screenshot of successful build
- [ ] Screenshot of running container
- [ ] Screenshot of API response
- [ ] Your app.py code
- [ ] Your Dockerfile

