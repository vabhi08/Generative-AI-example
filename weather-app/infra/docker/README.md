# Docker notes
- One shared Dockerfile for all Node services keeps images consistent. Build with `--build-arg SERVICE=<name>`.
- Each image runs as a non-root user. Add a `HEALTHCHECK` once health endpoints exist.
- The web app has its own Dockerfile (`web/Dockerfile`): build with Vite, serve static files with nginx.
- Pin base image versions in CI for reproducible builds.
