FROM node:22-alpine AS build

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@10.24.0 --activate

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --ignore-scripts

COPY . .

ARG VITE_API_URL
ARG VITE_HMAC_SHARED_SECRET
ARG VITE_WORD_SECRET

ENV VITE_API_URL=$VITE_API_URL
ENV VITE_HMAC_SHARED_SECRET=$VITE_HMAC_SHARED_SECRET
ENV VITE_WORD_SECRET=$VITE_WORD_SECRET

RUN pnpm run build

FROM nginx:1.29-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
