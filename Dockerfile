# Runs the suite in the official Playwright image (browsers pre-installed).
# Keep the image tag in step with the @playwright/test version in package.json.
FROM mcr.microsoft.com/playwright:v1.65.2-noble
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ENV CI=true
CMD ["npx", "playwright", "test"]
