# Розгортання (Go Live)

Схема: **GitHub** (код) → **Railway** (один проєкт із трьох сервісів: MySQL, backend і frontend у Docker).

| Що | Адреса |
|---|---|
| Сайт | https://ukr-mythology-bakhmutchenko.up.railway.app |
| API | https://bakhmutchenko-ukr-mythology-production.up.railway.app/api/health |
| Код | https://github.com/skadi-bloodyhoney/Bakhmutchenko-ukr-mythology |

Render.com не підійшов, бо безкоштовної MySQL там немає. Vercel для frontend спочатку планувався, але реєстрацію там не вдалося підтвердити телефоном, тому frontend теж розміщено на Railway.

## 1. GitHub

```powershell
git remote add github https://github.com/skadi-bloodyhoney/Bakhmutchenko-ukr-mythology.git
git push -u github master --tags
```

## 2. Railway: база даних і backend

1. railway.com → **New Project → GitHub Repository** → репозиторій. Railway має доступ лише до цього репозиторію (**Configure GitHub App → Only select repositories**).
2. **Settings → Root Directory**: `/backend_ukr_mythology`. Railway збирає звичайний `Dockerfile`.
3. **+ Add → Database → MySQL**.
4. У сервісі backend → **Variables**:

| Змінна | Значення |
|---|---|
| `DB_HOST` | `${{MySQL.MYSQLHOST}}` |
| `DB_PORT` | `${{MySQL.MYSQLPORT}}` |
| `DB_NAME` | `${{MySQL.MYSQLDATABASE}}` |
| `DB_USER` | `${{MySQL.MYSQLUSER}}` |
| `DB_PASSWORD` | `${{MySQL.MYSQLPASSWORD}}` |
| `PORT` | `3000` |
| `ADMIN_API_KEY` | довгий випадковий рядок (не показуйте нікому, не комітьте) |
| `CORS_ORIGIN` | адреса frontend з кроку 3 |

5. **Settings → Deploy → Pre-deploy Command**: `node src/db/init.js`. Скрипт створює таблиці зі `schema.sql` і додає тестові дані з `seed.sql`, лише якщо каталог порожній, тому його безпечно запускати перед кожним розгортанням.
6. **Settings → Networking → Generate Domain**, порт `3000`.
7. Перевірка: `/api/health` повертає `{"status":"ok",...}`.

Railway не підтримує `RUN --mount=type=secret` у Dockerfile. Тому варіант із сертифікатом антивірусу (Avast перевіряє HTTPS і npm у контейнері не довіряє з'єднанню) винесено в `Dockerfile.local`, який використовується лише локально через `docker-compose.override.yml`.

## 3. Railway: frontend

1. У тому ж проєкті **+ Add → GitHub Repository** → той самий репозиторій.
2. **Root Directory**: `/frontend_ukr_mythology`. Railway збирає `Dockerfile`: Vite готує статику, а nginx віддає її із заголовками безпеки.
3. **Variables**: `VITE_API_URL` = адреса backend без `/` у кінці. Змінна потрібна під час збірки (адреса потрапляє в код і в Content-Security-Policy), тому після її зміни треба перезапустити деплой.
4. **Networking → Generate Domain** (порт `8080`), за потреби змініть назву піддомену.
5. Отриману адресу впишіть у `CORS_ORIGIN` сервісу backend.

## 4. Перевірка

- На сайті пошук «Мавка» показує картку.
- `DELETE /api/mythological-objects/1` без ключа повертає 401, `?categoryId=abc` — 400.
- У відповіді сайту є заголовки `Content-Security-Policy`, `X-Frame-Options` і `Strict-Transport-Security`.
- Запит з `Origin: https://evil.example` не отримує заголовка `Access-Control-Allow-Origin`.
