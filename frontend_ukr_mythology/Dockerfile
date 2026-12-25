# Сайт «Українська міфологія»: збірка Vite, далі статику віддає nginx із захисними заголовками
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Адреса API потрапляє в код під час збірки
ARG VITE_API_URL=http://localhost:3000
RUN npm run build

# nginx із пакетів Alpine: виправлення безпеки приходять через apk
FROM alpine:3.25
RUN apk add --no-cache --upgrade nginx gettext-envsubst && apk upgrade --no-cache
# Та сама адреса потрібна nginx для Content-Security-Policy (connect-src)
ARG VITE_API_URL=http://localhost:3000
ENV VITE_API_URL=$VITE_API_URL PORT=8080
COPY nginx.conf.template /etc/nginx/nginx.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

# Запуск від непривілейованого користувача
USER nginx
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s \
  CMD wget -qO /dev/null http://127.0.0.1:${PORT:-8080}/ || exit 1

CMD ["sh", "-c", "envsubst '$PORT $VITE_API_URL' < /etc/nginx/nginx.conf.template > /tmp/nginx.conf && exec nginx -c /tmp/nginx.conf -g 'daemon off;'"]
