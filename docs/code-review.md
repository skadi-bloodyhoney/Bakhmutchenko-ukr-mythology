# Cross-Review коду MVP v1.0.0

Проєкт індивідуальний, тому перехресне рев'ю виконано за ролями: як backend-розробниця переглянуто код frontend, як frontend-розробниця — код backend. Рев'ю проведено в гілці `review/cross-review` відносно тегу `v1.0.0`. Шукали проблеми рівня 2 (архітектура) і рівня 3 (безпека).

| № | Файл і рядок (v1.0.0) | Рівень | Коментар | Рішення |
|---|---|---|---|---|
| 1 | `backend/src/routes/mythologicalObjects.js:10–12` | 3 — Безпека | POST, PUT і DELETE доступні будь-кому без авторизації. Будь-хто може видалити весь каталог одним циклом запитів. | Tech Debt TD-01 |
| 2 | `backend/src/controllers/mythologicalObjects.js:37, 47` | 3 — Безпека | `create(req.body)` і `update(req.body)` записують у БД усі поля з запиту (mass assignment): можна підмінити `id`, `isPublished`, `createdAt`. | Tech Debt TD-02 |
| 3 | `backend/src/controllers/mythologicalObjects.js:18` | 3 — Безпека | Публічний список віддає неопубліковані записи; параметр `published=false` показує чернетки. | Tech Debt TD-02 |
| 4 | `backend/src/server.js:13` | 3 — Безпека | `cors()` без параметрів дозволяє запити з будь-якого домену. Для production треба обмежити адресою фронтенду. | Tech Debt TD-05 |
| 5 | `backend/src/controllers/mythologicalObjects.js:16–17` | 2 — Архітектура | `categoryId` і `regionId` з query не валідуються: рядок `abc` доходить до MySQL і дає 500 замість 400. | Tech Debt TD-04 |
| 6 | `backend/src/controllers/mythologicalObjects.js:20` | 2 — Архітектура | `findAll` без `limit`: зі зростанням каталогу відповідь буде дедалі важчою. Потрібна пагінація. | Беклог BL-15 |
| 7 | `backend/src/server.js:24` | 2 — Архітектура | `sequelize.sync()` під час кожного запуску змінює схему БД. У production схему мають змінювати міграції. | Беклог BL-17 |
| 8 | `frontend/src/App.jsx:24` | 2 — Архітектура | Адресу API `http://localhost:3000` записано в коді, тому після деплою фронтенд не знайде сервер. | Tech Debt TD-03 |
| 9 | `frontend/src/App.jsx:11–39` | 2 — Архітектура | Запит без `AbortController`: якщо швидко шукати двічі, пізніша відповідь може перезаписатися ранньою. | Беклог UX-03 |
| 10 | `frontend/src/App.jsx` (243 рядки) | 2 — Архітектура | Увесь інтерфейс в одному компоненті. Пошук, картки результатів і детальний опис варто винести в окремі компоненти. | Tech Debt TD-06 |

Проблеми, які можна виправити до 5 хвилин (форматування, невикористана змінна `err`), виправлено одразу в гілці `fix/lint-errors`. Решту занесено в реєстр технічного боргу (`docs/tech-debt.md`).
