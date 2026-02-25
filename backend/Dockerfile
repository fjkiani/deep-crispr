# Multi-stage Dockerfile for FastAPI Backend + Governance Engine
# Supports DEMO_MOCK_MODE=true (no CLI needed) and live mode with lbx_cli

# Stage 1: Build dependencies
FROM python:3.12-slim as builder

WORKDIR /app

# Install build dependencies (git needed for submodule installs)
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    git \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements and install
COPY requirements.txt .
RUN pip wheel --no-cache-dir --no-deps --wheel-dir /app/wheels -r requirements.txt
# Install gunicorn for production ASGI server
RUN pip wheel --no-cache-dir --no-deps --wheel-dir /app/wheels gunicorn==21.2.0

# Stage 2: Final Production Image
FROM python:3.12-slim

WORKDIR /app

# Install runtime dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    libpq5 \
    && rm -rf /var/lib/apt/lists/*

# Copy wheels from builder and install
COPY --from=builder /app/wheels /wheels
COPY --from=builder /app/requirements.txt .
RUN pip install --no-cache /wheels/*

# Copy backend source code
COPY . .

# Set environment variables for production
ENV PYTHONUNBUFFERED=1
ENV PYTHONDONTWRITEBYTECODE=1
# Default port to 8000 (Render injects $PORT dynamically)
ENV PORT=8000
# Governance Engine mode — set to false in Render dashboard for live certifications
ENV DEMO_MOCK_MODE=true
# PYTHONPATH for domain evaluators and backend module resolution
ENV PYTHONPATH=/app

# Expose the API port
EXPOSE $PORT

# Run using Gunicorn with Uvicorn workers for production scaling
CMD gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:$PORT
