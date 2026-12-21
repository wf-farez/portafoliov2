# Etapa 1: compilar el sitio
FROM node:22-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx astro build --config astro.config.docker.mjs

# Etapa 2: mostrarlo con Nginx
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
