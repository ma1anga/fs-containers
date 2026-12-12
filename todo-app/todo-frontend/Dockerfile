FROM node:24 AS build-stage
WORKDIR /usr/src/app

COPY . .

RUN npm ci
RUN npm test

# Uncomment to run against the locally running backend
# ENV VITE_BACKEND_URL="http://localhost:3000"

# This is to run this container as part of the full docker-compose.yml
ENV VITE_BACKEND_URL="http://localhost:8080/api"

RUN npm run build

FROM nginx:1.29-alpine

COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html
