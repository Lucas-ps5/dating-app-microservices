# Build one NestJS application from the shared monorepo.
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
ARG APP_NAME
RUN npm run build:all \
    && (test -f "dist/apps/${APP_NAME}/src/main.js" || \
        test -f "dist/apps/${APP_NAME}/apps/${APP_NAME}/src/main.js") \
    && npm prune --omit=dev

FROM node:22-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app

ARG APP_NAME
ENV APP_NAME=${APP_NAME}
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --from=build --chown=node:node /app/package.json ./package.json
USER node
EXPOSE 3000
CMD ["sh", "-c", "if [ -f dist/apps/${APP_NAME}/src/main.js ]; then node dist/apps/${APP_NAME}/src/main.js; else node dist/apps/${APP_NAME}/apps/${APP_NAME}/src/main.js; fi"]
