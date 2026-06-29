# Use official Node.js LTS image
FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .

ENV NODE_ENV=production

RUN npm run build

EXPOSE 3000
CMD ["node", ".next/standalone/server.js"]
