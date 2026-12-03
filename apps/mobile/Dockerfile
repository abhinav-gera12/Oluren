FROM node:22-bookworm-slim

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

ENV CI=1
ENV EXPO_NO_TELEMETRY=1
ENV EXPO_NO_TYPESCRIPT_SETUP=1
ENV EXPO_DEVTOOLS_LISTEN_ADDRESS=0.0.0.0
ENV EXPO_PUBLIC_API_URL=http://localhost:8000

EXPOSE 8081
CMD ["npx", "expo", "start", "--web", "--port", "8081", "--host", "lan"]
