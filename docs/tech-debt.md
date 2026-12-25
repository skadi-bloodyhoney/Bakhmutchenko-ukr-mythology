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
| TD-07 | Вразливі залежності | Backend: body-parser (high), qs, semver, uuid (moderate). Frontend: vite, source-map-js (high). Оновити через `npm audit fix`. | High | Виконано (uuid оновлено до 11.1.1 через overrides) |
| TD-08 | Вразливість mysql2 ≤ 3.24.6 (GHSA-f763-mv98-7rv9) | Оновити до 3.27.0; після оновлення дозволити `allowPublicKeyRetrieval`, інакше вхід не вдається після перезапуску MySQL. | High | Виконано |
| TD-09 | 500 замість 400 для некоректних даних об'єкта | Знайшов OWASP ZAP. Обмежити довжину й тип усіх полів, помилки зовнішнього ключа повертати як 400. | Medium | Виконано |
| TD-10 | Немає обмеження частоти запитів (BL-12) | Додати express-rate-limit: 300 запитів за хвилину, 30 — для зміни даних. | Medium | Виконано |
| TD-11 | Сайт без заголовків безпеки | Віддавати статику через nginx із CSP, X-Frame-Options, HSTS. | Medium | Виконано |
| TD-12 | npm у production-образі | Видалити npm з образу backend, оновити пакети Alpine: Trivy показував 26 вразливостей High. | High | Виконано |
| TD-13 | MySQL від root | Окремий користувач `mythology_app` з правами лише на свою базу (docker-compose). | Low | Виконано |
