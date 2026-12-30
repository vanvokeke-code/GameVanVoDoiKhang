FROM node:22-alpine
WORKDIR /app
COPY server/package*.json server/
RUN cd server && npm ci --omit=dev
COPY . .
ENV PORT=8080 TIN_PROXY=1
EXPOSE 8080
USER node
CMD ["node", "server/server.js"]
