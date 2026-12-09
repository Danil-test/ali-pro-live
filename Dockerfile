FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY server.js ./
COPY public ./public
COPY downloads ./downloads
ENV PORT=8000
EXPOSE 8000
CMD ["node", "server.js"]
