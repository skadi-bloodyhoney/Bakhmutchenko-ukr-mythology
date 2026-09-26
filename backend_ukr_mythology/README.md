# Backend — «Українська міфологія»

Back-end частина навчального вебпроєкту для систематизації та дослідження української міфології.

## Технології
Node.js, Express, MySQL, Sequelize ORM, REST API, JSON, express-validator, Helmet, CORS.

## Запуск
1. Встановити Node.js та MySQL.
2. Виконати `database/schema.sql` у MySQL.
3. Скопіювати `.env.example` у `.env` та вказати параметри MySQL.
4. Виконати `npm install`.
5. Запустити `npm start`.

Сервер: `http://localhost:3000`.

## Основні маршрути
- GET `/api/health`
- GET `/api/mythological-objects`
- GET `/api/mythological-objects/:id`
- POST `/api/mythological-objects`
- PUT `/api/mythological-objects/:id`
- DELETE `/api/mythological-objects/:id`
- GET `/api/meta/categories`
- GET `/api/meta/regions`
- GET `/api/meta/sources`

Для каталогу підтримуються параметри `search`, `type`, `categoryId`, `regionId`, `published`.

`node_modules` і `.env` не включені до архіву.
