
FROM mongo:8

# Install Node.js 22 and Supervisor
RUN apt-get update \
    && apt-get install -y curl ca-certificates supervisor \
    && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y nodejs \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install backend and frontend dependencies
COPY backend/package*.json ./backend/
COPY frontend/package*.json ./frontend/

RUN cd backend && npm ci \
    && cd ../frontend && npm ci

# Copy application source
COPY backend/ ./backend/
COPY frontend/ ./frontend/

# Copy process configuration and startup script
COPY docker/supervisord.conf /etc/supervisor/conf.d/app.conf
COPY docker/start.sh /app/start.sh

RUN chmod +x /app/start.sh

EXPOSE 5173 5000 27017

CMD ["/app/start.sh"]
