# Backend — «Українська міфологія»

Back-end частина навчального вебпроєкту для систематизації та дослідження української міфології.

## Технології
Node.js, Express, MySQL, Sequelize ORM, REST API, JSON, express-validator, Helmet, CORS, Winston, Jest.

## Запуск
1. Встановити Node.js та MySQL.
2. Виконати `database/schema.sql`, за потреби — `database/seed.sql` (тестові дані).
3. Скопіювати `.env.example` у `.env` та вказати параметри MySQL, `ADMIN_API_KEY` і `CORS_ORIGIN`.
4. Виконати `npm install`.
5. Запустити `npm start`. Перевірка коду: `npm run lint`.

Сервер: `http://localhost:3000`.

### Через Docker
У корені репозиторію: скопіювати `.env.example` у `.env`, змінити паролі, потім `docker compose up --build`.
Сайт відкриється на `http://localhost:5173`, API — на `http://localhost:3000`.

Backend підключається до MySQL окремим користувачем `mythology_app` з правами лише на свою базу. MySQL створює його тільки під час першого запуску, тому для бази, створеної до версії 1.3.0, потрібен чистий том: `docker compose down -v` (видаляє локальні дані).
Розгортання на хостингу описано в `docs/DEPLOY.md`.

## Тести
- `npm test` — модульні тести й тести API (Jest, supertest), база не потрібна.
- `npm run test:coverage` — покриття, поріг 60 % рядків.
- `tests/postman/` — колекція Postman; ручні тест-кейси — `docs/test-cases.md`.
- Стрес-тест: `load-tests/locustfile.py`, результати — `docs/load-test.md`.

## Безпека
- Опис API — `docs/openapi.yaml`, звіт перевірки OWASP ZAP і Trivy — `docs/security-report.md`.
- `RATE_LIMIT_MAX` і `RATE_LIMIT_WRITE_MAX` — ліміт запитів з однієї IP-адреси за хвилину (усі маршрути і зміна даних). Понад ліміт — 429. Перед стрес-тестом ліміт треба підняти.

## Журнал
Winston пише JSON у stdout. `LOG_LEVEL` задає рівень, `LOG_COLOR=true` вмикає кольори. Заголовки й тіло запитів не логуються.

## Основні маршрути
- GET `/api/health` — 200, якщо є з'єднання з базою, інакше 503
- GET `/api/mythological-objects`
- GET `/api/mythological-objects/:id`
- POST `/api/mythological-objects` *
- PUT `/api/mythological-objects/:id` *
- DELETE `/api/mythological-objects/:id` *
- GET `/api/meta/categories`
- GET `/api/meta/regions`
- GET `/api/meta/sources`

\* потрібен заголовок `X-API-Key` зі значенням `ADMIN_API_KEY`, інакше 401.

Для каталогу підтримуються параметри `search` (до 100 символів), `type`, `categoryId`, `regionId`. Публічний API повертає лише опубліковані записи.

`node_modules` і `.env` не включені до архіву.
