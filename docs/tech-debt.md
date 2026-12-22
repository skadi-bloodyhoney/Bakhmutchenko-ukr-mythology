# Реєстр зауважень (Technical Debt)

Джерела: коментарі Cross-Review (`docs/code-review.md`) і звіти ESLint та npm audit (`docs/evidence/`).
Відповідальна за всі завдання: Бахмутченко І. М. Перевіряючий: Толстунов В. О.

| ID | Тікет | Опис технічною мовою | Пріоритет | Статус |
|---|---|---|---|---|
| TD-01 | Захист маршрутів зміни даних | Додати middleware `requireAdminKey`: POST, PUT, DELETE `/api/mythological-objects` приймаються лише із заголовком `X-API-Key`, що збігається з `ADMIN_API_KEY` у змінних середовища; інакше 401. | Critical | Виконано |
| TD-02 | Mass assignment і витік чернеток | У `create`/`update` передавати в Sequelize лише дозволені поля (`fields`). Публічний `GET` повертає тільки `isPublished = true`. | Critical | Виконано |
| TD-03 | Адреса API в коді фронтенду | Винести `http://localhost:3000` у змінну `VITE_API_URL`, додати `.env.example`. | High | Виконано |
| TD-04 | 500 замість 400 для некоректних параметрів | Валідувати `categoryId`, `regionId` (ціле ≥ 1) і `search` (до 100 символів) у query через express-validator. | High | Виконано |
| TD-05 | Відкритий CORS | Дозволяти лише домени зі змінної `CORS_ORIGIN` (через кому); без змінної — усі, для локальної розробки. | Medium | Виконано |
| TD-06 | Монолітний компонент App.jsx | Винести `SearchResults`, `ObjectDetails`, `CategoryCards` в окремі компоненти. | Medium | У беклозі (Tech Debt) |
| TD-07 | Вразливі залежності | Backend: body-parser (high), qs, semver, uuid (moderate). Frontend: vite, source-map-js (high). Оновити через `npm audit fix`. | High | Виконано частково (uuid у складі sequelize) |
| TD-08 | Вразливість mysql2 ≤ 3.24.6 (GHSA-f763-mv98-7rv9) | Оновити до 3.27.0; після оновлення дозволити `allowPublicKeyRetrieval`, інакше вхід не вдається після перезапуску MySQL. | High | Виконано |
