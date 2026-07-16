# Dockerfile Deep Dive - Line by Line Explanation

Understand exactly what each instruction in our demo Dockerfiles does and why it matters.

---

## 📚 **Demo 1: Simple Flask App**

### Complete Dockerfile
```dockerfile
# Demo 1: Hello World Docker Container
# Simple Python Flask application

FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY app.py .

EXPOSE 5000

CMD ["python", "app.py"]
```

### Line-by-Line Breakdown

#### **1. `FROM python:3.9-slim`**
```dockerfile
FROM python:3.9-slim
```

**What it does:**
- Starts your image from an existing **base image**
- `python:3.9` = Python 3.9 runtime
- `slim` = Lightweight version (90MB instead of 300MB+)

**Why it matters:**
- No need to install Python yourself
- Consistent Python version across all containers
- Saves disk space with `slim` variant

**Alternatives:**
```dockerfile
FROM python:3.9              # Full version with more tools
FROM python:3.9-alpine       # Ultra-lightweight (40MB)
FROM ubuntu:20.04            # Start from plain Linux (bigger, more control)
```

---

#### **2. `WORKDIR /app`**
```dockerfile
WORKDIR /app
```

**What it does:**
- Creates directory `/app` inside the container
- All following commands run from this directory
- Like `cd /app` on Linux

**Why it matters:**
- Organizes files inside container
- Makes paths clearer
- All COPY, RUN, CMD work relative to this path

**Example:**
```dockerfile
WORKDIR /app
COPY requirements.txt .    # Copies to /app/requirements.txt (not /requirements.txt)
COPY app.py .              # Copies to /app/app.py
```

---

#### **3. `COPY requirements.txt .`**
```dockerfile
COPY requirements.txt .
```

**What it does:**
- Copies `requirements.txt` from your **host machine** → **container**
- `.` means "current WORKDIR" (which is `/app`)

**Why it matters:**
- Makes your Python dependencies available in the container
- Docker needs to know what to install
- Copies from host (where you are) to container (where app runs)

**Syntax:**
```dockerfile
COPY <source on host> <destination in container>
COPY requirements.txt .              # Copy to current directory
COPY requirements.txt /app/          # Copy to /app/ (explicit path)
COPY ./requirements.txt /app/reqs.txt # Copy and rename
COPY . .                              # Copy entire directory
```

---

#### **4. `RUN pip install --no-cache-dir -r requirements.txt`**
```dockerfile
RUN pip install --no-cache-dir -r requirements.txt
```

**What it does:**
- Runs a command **inside the container** during build
- Installs Python packages from `requirements.txt`
- `--no-cache-dir` saves 50MB of disk space

**Why it matters:**
- Installs Flask and dependencies
- Happens during **build**, not when container runs
- `--no-cache-dir` makes image smaller

**Without optimization:**
```dockerfile
RUN pip install -r requirements.txt    # Slower, larger image (400MB vs 200MB)
```

**Best practice:**
```dockerfile
# Don't run as root
RUN useradd -m appuser
RUN pip install --no-cache-dir -r requirements.txt
USER appuser

# Or combine multiple commands
RUN pip install --no-cache-dir -r requirements.txt && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*
```

---

#### **5. `COPY app.py .`**
```dockerfile
COPY app.py .
```

**What it does:**
- Copies your Flask application code to container
- Goes to `/app/app.py` (WORKDIR + `.`)

**Why it matters:**
- Container needs your application code to run
- Kept separate from `COPY requirements.txt` for caching (see below)

**Why order matters:**
```dockerfile
# ❌ BAD - Rebuilds entire image if any file changes
COPY . .                            # Copy everything
RUN pip install -r requirements.txt

# ✅ GOOD - Rebuilds only app if code changes, reuses cached pip install
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY app.py .
```

Dependencies rarely change, but code changes often!

---

#### **6. `EXPOSE 5000`**
```dockerfile
EXPOSE 5000
```

**What it does:**
- **Documents** that the app listens on port 5000
- Does **NOT** actually open the port
- Like putting a label on a door

**Why it matters:**
- Tells developers/operators which port to use
- Reference for port mapping
- Doesn't make port accessible without `-p` flag

**Usage:**
```powershell
# EXPOSE just documents, doesn't open
# You still need -p flag
docker run -p 5000:5000 my-app

# Without EXPOSE, it still works, just undocumented
docker run -p 5000:5000 my-app  # Works fine
```

**Multiple ports:**
```dockerfile
EXPOSE 5000
EXPOSE 8080
EXPOSE 3000
```

---

#### **7. `CMD ["python", "app.py"]`**
```dockerfile
CMD ["python", "app.py"]
```

**What it does:**
- **Default command** to run when container starts
- Runs `python app.py` automatically
- Can be overridden when you run the container

**Why it matters:**
- Container knows what to do when it starts
- No need to specify command every time
- Matches your entrypoint

**Comparison: CMD vs ENTRYPOINT**
```dockerfile
# CMD - Can be overridden
CMD ["python", "app.py"]
docker run my-app                    # Runs: python app.py
docker run my-app bash               # Runs: bash (overrides CMD)

# ENTRYPOINT - Cannot be overridden (better for production)
ENTRYPOINT ["python", "app.py"]
docker run my-app                    # Runs: python app.py
docker run my-app bash               # Runs: python app.py bash (passes bash as argument)
```

---

## 🏗️ **Build Process Visualization**

```
Dockerfile
    ↓
┌─────────────────────────────┐
│ Layer 1: FROM python:3.9    │ ← Base image (200MB)
├─────────────────────────────┤
│ Layer 2: WORKDIR /app       │ ← Create directory
├─────────────────────────────┤
│ Layer 3: COPY requirements  │ ← Add file (1KB)
├─────────────────────────────┤
│ Layer 4: RUN pip install    │ ← Install packages (50MB)
├─────────────────────────────┤
│ Layer 5: COPY app.py        │ ← Add code (5KB)
├─────────────────────────────┤
│ Layer 6: EXPOSE 5000        │ ← Document port
├─────────────────────────────┤
│ Layer 7: CMD ["python"...]  │ ← Set default command
└─────────────────────────────┘
         ↓
    Final Image (250MB)
```

Each instruction creates a **layer**. Docker caches layers for speed!

---

## 💾 **Caching & Why Order Matters**

### ❌ Bad Order
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY app.py .                    # Code changes frequently
RUN pip install -r requirements.txt  # Installs every time code changes!
COPY requirements.txt .
```

**Problem:** Every time you update `app.py`, Docker rebuilds the pip install layer (slow!)

### ✅ Good Order
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .          # Dependencies rarely change
RUN pip install -r requirements.txt  # Built once, cached
COPY app.py .                    # Code changes (quick rebuild)
```

**Benefit:** pip install layer is cached. Rebuilds are 10x faster!

---

## 🐋 **Demo 2 & 3: Docker Compose Dockerfiles**

### Demo 2 & 3 Backend Dockerfile
```dockerfile
FROM python:3.9-slim

# Install PostgreSQL client libraries
RUN apt-get update && apt-get install -y \
    libpq-dev \
    gcc \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app.py .

EXPOSE 5000

CMD ["python", "app.py"]
```

### What's Different?

#### **Additional Build Dependencies**
```dockerfile
RUN apt-get update && apt-get install -y \
    libpq-dev \
    gcc \
    && rm -rf /var/lib/apt/lists/*
```

**Why:**
- PostgreSQL needs `libpq-dev` and `gcc` to compile the psycopg2 package
- Needed only for building (not runtime)
- `rm -rf /var/lib/apt/lists/*` cleans up apt cache (saves 50MB!)

**Multi-stage build optimization:**
```dockerfile
# Build stage
FROM python:3.9 as builder
RUN apt-get update && apt-get install -y gcc libpq-dev
COPY requirements.txt .
RUN pip wheel --no-cache-dir --node-index-url-line-build-dir /wheels -r requirements.txt

# Runtime stage (smaller!)
FROM python:3.9-slim
COPY --from=builder /wheels /wheels
COPY --from=builder /usr/lib/python3.9/site-packages /usr/lib/python3.9/site-packages
COPY app.py .
```

---

## 🎯 **Dockerfile Best Practices**

### ✅ DO

1. **Use specific versions**
   ```dockerfile
   FROM python:3.9-slim          # Specific ✅
   FROM python:latest            # Avoid ❌
   ```

2. **Chain commands to reduce layers**
   ```dockerfile
   RUN apt-get update && \
       apt-get install curl && \
       apt-get clean
   ```

3. **Order by change frequency**
   ```dockerfile
   FROM python:3.9-slim
   COPY requirements.txt .        # Rarely changes
   RUN pip install -r requirements.txt
   COPY app.py .                  # Changes often
   ```

4. **Use .dockerignore**
   ```
   __pycache__
   *.pyc
   .git
   .env
   ```

5. **Use Alpine/Slim variants**
   ```dockerfile
   FROM python:3.9-slim           # 150MB (good)
   FROM python:3.9-alpine         # 50MB (smaller)
   FROM python:3.9                # 300MB+ (large)
   ```

### ❌ DON'T

1. **Run as root**
   ```dockerfile
   ❌ RUN pip install flask
   ✅ RUN useradd appuser && su appuser && pip install flask
   ```

2. **Store secrets in image**
   ```dockerfile
   ❌ ENV DATABASE_PASSWORD=secret
   ✅ Use environment variables at runtime
   ```

3. **One process per container violation**
   ```dockerfile
   ❌ RUN apt-get install nginx postgres apache2
   ✅ Use docker-compose for multiple services
   ```

---

## 📊 **Size Comparison**

| Base Image | Size |
|-----------|------|
| `python:3.9` | 310MB |
| `python:3.9-slim` | 150MB |
| `python:3.9-alpine` | 50MB |
| `ubuntu:20.04` | 77MB |
| `alpine:latest` | 7MB |

**Lesson:** Use the smallest base image that meets your needs!

---

## 🔍 **Inspect Image Layers**

```powershell
# See all layers of an image
docker history hello-docker:1.0

# Output shows each instruction and its size
```

---

## 🚀 **Advanced: Multi-Stage Build**

Reduces final image size by using build and runtime stages:

```dockerfile
# Stage 1: Builder (big, has build tools)
FROM python:3.9 as builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --user --no-cache-dir -r requirements.txt

# Stage 2: Runtime (small, only runtime files)
FROM python:3.9-slim
WORKDIR /app
COPY --from=builder /root/.local /root/.local
COPY app.py .
ENV PATH=/root/.local/bin:$PATH
CMD ["python", "app.py"]
```

**Result:**
- First build: 350MB (temporary, discarded)
- Final image: 150MB (only runtime dependencies)

---

## 📖 **Complete Reference**

| Instruction | Purpose | Example |
|------------|---------|---------|
| `FROM` | Base image | `FROM python:3.9-slim` |
| `WORKDIR` | Working directory | `WORKDIR /app` |
| `COPY` | Copy files host→container | `COPY app.py .` |
| `ADD` | Copy + auto-extract* | `ADD app.tar.gz .` |
| `RUN` | Execute command | `RUN pip install flask` |
| `ENV` | Environment variable | `ENV PORT=5000` |
| `EXPOSE` | Document port | `EXPOSE 5000` |
| `VOLUME` | Mount point | `VOLUME /data` |
| `USER` | Runtime user | `USER appuser` |
| `HEALTHCHECK` | Health check | `HEALTHCHECK CMD curl localhost` |
| `CMD` | Default command | `CMD ["python", "app.py"]` |
| `ENTRYPOINT` | Entrypoint program | `ENTRYPOINT ["python"]` |
| `ARG` | Build argument | `ARG VERSION=1.0` |
| `LABEL` | Metadata | `LABEL version="1.0"` |

---

## 💡 **Key Takeaways**

1. **FROM** = Start with a base
2. **RUN** = Execute during build
3. **COPY/ADD** = Add files from host
4. **WORKDIR** = Set working directory
5. **EXPOSE** = Document ports (doesn't open them)
6. **CMD** = Default startup command
7. **Order matters** = Cache frequently-changing items after rarely-changing ones
8. **Smaller is better** = Use alpine/slim variants
9. **Cleanup** = Remove build artifacts to save space
10. **Security** = Don't run as root, don't store secrets

---

**Next:** Check out [STUDENT_ASSIGNMENT.md](STUDENT_ASSIGNMENT.md) to practice writing your own Dockerfile!
