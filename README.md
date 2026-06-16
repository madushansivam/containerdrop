# ContainerDrop

Dockerized Node.js REST API — Portfolio Project 01.

## Stack
Node.js · Express · Docker (multi-stage Alpine) · AWS EC2 · Linux

## What It Does
Task management REST API containerized with a 55MB multi-stage Docker image.
Local Docker deployment. EC2 deployment in progress.

## Run It
```bash
docker run -d -p 3000:3000 madushansivam/containerdrop:v1
curl http://localhost:3000/health
```

## Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| GET | /health | Status + uptime |
| GET | /tasks | List tasks |
| POST | /tasks | Create task |
| PATCH | /tasks/:id | Mark done |

## What I Learned
- Multi-stage Docker builds reduce image size significantly
- Port conflicts need to be diagnosed before re-running containers
- node_modules must never be committed — .gitignore is non-negotiable
