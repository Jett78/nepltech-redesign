# Stage 1: Build the Next.js application
FROM node:20-alpine AS builder

# Install dependencies and build tools
WORKDIR /app
COPY package.json package-lock.json ./
# Install only production dependencies first
RUN npm ci

# Copy all files for the build (including .env or necessary configs)
COPY . .

# Build the Next.js application (output goes to .next)
RUN npm run build

# ---

# Stage 2: Production Runtime Environment
# Use a lightweight node image for running the app
FROM node:20-alpine AS runner

# Set environment variables for Next.js to run in production mode
ENV NODE_ENV production
ENV PORT 3000

# Set the working directory
WORKDIR /app

# Copy necessary files from the builder stage
# Copy only the built files, public folder, and production dependencies
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Expose the port
EXPOSE 3000

# Start the application using the Next.js production server
# This command is much faster to start than the standard 'npm start'
CMD ["npm", "run", "start"]