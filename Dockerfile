FROM node:22 AS build
WORKDIR /app

# Copy package files first for better layer caching
COPY package.json package-lock.json* ./

# Install all dependencies (including dev dependencies)
RUN npm ci --no-audit --no-fund

# Cache bust argument for forcing rebuilds when needed
ARG CACHE_BUST=unknown

# Copy source code
COPY . .

# Build the application
RUN rm -rf dist || true
RUN npm run build

# Clean up .npmrc after build for security
RUN rm -f .npmrc

FROM node:22-slim AS production
WORKDIR /app

COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev --no-audit --no-fund

# Clean up the .npmrc file after installation for security
RUN rm -f .npmrc

# Copy built application from build stage
COPY --from=build /app/dist ./dist
COPY --from=build /app/src/swagger/favicon.ico ./dist/swagger/
COPY --from=build /app/src/swagger/swagger-custom.css ./dist/swagger/
COPY --from=build /app/src/swagger/logo-lev.png ./dist/swagger/

# Clean up npm cache and temporary files for smaller image size
RUN npm cache clean --force && \
  rm -rf /tmp/* && \
  rm -rf /var/lib/apt/lists/* && \
  rm -rf ~/.npm

# Create non-root user for security
RUN groupadd -r nodeuser && useradd -r -g nodeuser nodeuser
RUN chown -R nodeuser:nodeuser /app
USER nodeuser

EXPOSE 3000

CMD ["node", "dist/index.js"]