# server/Dockerfile
FROM node:18

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy rest of the source code
COPY . .

# Expose backend port
EXPOSE 4000

# Run server
CMD ["npm", "run", "dev"]
