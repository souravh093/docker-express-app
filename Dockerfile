# ── Stage: Base Image ─────────────────────────────────────────────
FROM node:20-alpine

# ── Set Working Directory ─────────────────────────────────────────────────
WORKDIR /app

# ── Copy Dependency Files First (for layer caching) ──────────────
COPY package*.json ./
COPY tsconfig.json ./

# ── Install ALL Dependencies (including devDependencies) ─────────
RUN npm install

# ── Copy Source Code ─────────────────────────────────────────────
COPY src/ ./src/

# ── Compile TypeScript → JavaScript ──────────────────────────────
RUN npm run build

# ── Expose Port ──────────────────────────────────────────────────
EXPOSE 3000

# ── Set Environment ──────────────────────────────────────────────
ENV NODE=production
ENV PORT=3000

# ── Start the Application ─────────────────────────────────────────
CMD [ "node", "dist/index.js" ]