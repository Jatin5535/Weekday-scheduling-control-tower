FROM node:20-alpine

WORKDIR /app

# Copy root package files
COPY package*.json ./
COPY server/package*.json ./server/
COPY client/package*.json ./client/

# Install dependencies
RUN npm run install:all

# Copy source code
COPY . .

# Build the client React app
RUN npm run build

# Expose port (Cloud Run sets PORT env var)
EXPOSE 8080

# Start server
CMD ["npm", "start"]
