# Frontend Dockerfile - Sử dụng Node 20 (khuyến nghị)
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files trước để tận dụng cache layer
COPY package*.json ./
RUN npm install

# Copy toàn bộ source code
COPY . .

# Build React app
RUN npm run build

# Stage 2: Serve bằng Nginx
FROM nginx:alpine

# Copy build output từ stage 1
COPY --from=build /app/dist /usr/share/nginx/html

# Copy nginx config để proxy API calls
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]