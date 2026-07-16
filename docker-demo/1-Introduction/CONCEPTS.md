# Docker Concepts Explained

## What is Docker?
Docker is a containerization platform that allows you to package your application and all its dependencies into a standardized unit called a **Container**.

## Key Terminology

### Image
- A lightweight, standalone, executable package
- Contains application code + dependencies + libraries + runtime
- Similar to a class in OOP
- Think of it as a blueprint or template
- Stored in Docker registries (Docker Hub)

### Container
- A running instance of an image
- Similar to an object in OOP
- Lightweight and fast to start
- Isolated environment (own filesystem, processes, network)
- Multiple containers can run from the same image

### Dockerfile
- A text file containing instructions to build an image
- Each instruction creates a layer
- Instructions: FROM, RUN, COPY, EXPOSE, CMD, ENV, etc.
- Built and executed sequentially

### Docker Hub
- Public registry for Docker images
- Like an app store for containers
- Find pre-built images for most popular software
- Official images for Node.js, Python, PostgreSQL, etc.

### Volume
- Named or unnamed storage that persists beyond container lifecycle
- Allows containers to read/write persistent data
- Shared between host and container or between containers

### Docker Compose
- Tool to define and run multi-container applications
- Uses YAML configuration file
- Simplifies networking between containers
- One command to launch entire stack

## Container vs Virtual Machine

| Aspect | Container | Virtual Machine |
|--------|-----------|-----------------|
| **Size** | MB (lightweight) | GB (heavy) |
| **Boot Time** | Seconds | Minutes |
| **Isolation** | Process-level | OS-level |
| **Performance** | Near-native | Overhead |
| **Resource Usage** | Efficient | Heavy |
| **Use Case** | Microservices | Full environments |

## Docker Architecture

```
┌─────────────────────────────────────┐
│     Docker Client CLI               │
└──────────────┬──────────────────────┘
               │
               ├─→ docker build
               ├─→ docker run
               ├─→ docker pull
               └─→ docker push
               │
               ▼
┌─────────────────────────────────────┐
│     Docker Daemon                   │
│  (runs on host machine)             │
│  • Manages images                   │
│  • Manages containers               │
│  • Manages networks                 │
│  • Manages volumes                  │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│    Linux Kernel / Host OS           │
│  (namespaces, cgroups)              │
└─────────────────────────────────────┘
```

## Why Docker Matters

1. **Consistency:** Same container runs everywhere
2. **Isolation:** Applications don't interfere with each other
3. **Efficiency:** Lightweight compared to VMs
4. **Scalability:** Easy to deploy multiple instances
5. **Development:** Match production locally
6. **CI/CD:** Easier automation and testing
