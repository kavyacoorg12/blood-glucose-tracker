FROM node:24-bookworm-slim

WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Prisma 7 loads prisma.config.ts during generation, so supply a non-secret URL
# for this build-only command. Runtime commands use DATABASE_URL from Compose.
RUN DATABASE_URL=postgresql://localhost:5432/sweety npm exec -- prisma generate

EXPOSE 3030

CMD ["npm", "run", "dev"]
