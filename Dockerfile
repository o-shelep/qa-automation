# Версія образу точно збігається з версією @playwright/test у package.json
FROM mcr.microsoft.com/playwright:v1.63.0-noble

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

ENV TZ=Europe/Kyiv
ENV CI=true

# Облікові дані в образ не потрапляють: їх передають під час запуску
# (docker run --env-file .env ...)
CMD ["npx", "playwright", "test"]
