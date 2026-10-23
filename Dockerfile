# notes: the runtime (Node + dependencies). The code itself (server/, public/) and data/ are
# mounted by docker-compose.yml on this server, so a code change needs only a restart.
# A client install can bake the code in instead: the COPY lines below already do that.
FROM node:20-bookworm-slim

WORKDIR /app

# better-sqlite3 falls back to a source build when no prebuilt binary matches
RUN apt-get update && apt-get install -y --no-install-recommends python3 make g++ \
    && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY server ./server
COPY public ./public

# uid 1000 = node in this image = devuser on this server, so data/ stays devuser's
USER 1000:1000
ENV HOME=/home/node
EXPOSE 8050
CMD ["node", "server/index.js"]
