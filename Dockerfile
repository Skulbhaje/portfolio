FROM node:22-bookworm-slim AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ENV NEXT_PUBLIC_BASE_PATH=/portfolio

RUN npm run validate -- --no-browser \
    && touch out/.nojekyll

FROM scratch AS github-pages

COPY --from=build /app/out /
