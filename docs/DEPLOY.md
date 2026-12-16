# Розгортання (Go Live)

Схема: **GitHub** (код) → **Railway** (MySQL + backend у Docker) → **Vercel** (frontend).
Render.com теж підходить для backend, але безкоштовної MySQL там немає, тому базу все одно доведеться брати на Railway.

## 1. GitHub

1. Створіть порожній репозиторій `ukr-mythology` на github.com, без README.
2. У теці проєкту виконайте:

```powershell
git remote add origin https://github.com/<ваш-логін>/ukr-mythology.git
git push -u origin master --tags
```

## 2. Railway: база даних і backend

1. Увійдіть на railway.app через GitHub → **New Project → Deploy from GitHub repo** → оберіть `ukr-mythology`.
2. У налаштуваннях сервісу (**Settings**) вкажіть **Root Directory**: `backend_ukr_mythology`. Railway сам знайде `Dockerfile`.
3. У тому ж проєкті натисніть **+ New → Database → MySQL**.
4. У сервісі backend відкрийте **Variables** і додайте:

| Змінна | Значення |
|---|---|
| `DB_HOST` | `${{MySQL.MYSQLHOST}}` |
| `DB_PORT` | `${{MySQL.MYSQLPORT}}` |
| `DB_NAME` | `${{MySQL.MYSQLDATABASE}}` |
| `DB_USER` | `${{MySQL.MYSQLUSER}}` |
| `DB_PASSWORD` | `${{MySQL.MYSQLPASSWORD}}` |
| `ADMIN_API_KEY` | довгий випадковий рядок (не показуйте нікому) |
| `CORS_ORIGIN` | адреса фронтенду з кроку 3, наприклад `https://ukr-mythology.vercel.app` |

`PORT` Railway задає сам.

5. **Settings → Networking → Generate Domain**. Ви отримаєте адресу на кшталт `https://ukr-mythology-production.up.railway.app`.
6. Таблиці створить сам сервер під час першого запуску (`sequelize.sync()`). Тестові дані завантажте один раз: у сервісі MySQL відкрийте **Data → Query** і виконайте вміст `backend_ukr_mythology/database/seed.sql` без рядка `USE ukrainian_mythology;`.
7. Перевірте: `https://<адреса-backend>/api/health` має повернути `{"status":"ok",...}`.

## 3. Vercel: frontend

1. vercel.com → **Add New → Project** → оберіть репозиторій.
2. **Root Directory**: `frontend_ukr_mythology`, Framework: Vite (визначиться сам).
3. **Environment Variables**: `VITE_API_URL` = адреса backend з кроку 2.5, без `/` у кінці.
4. **Deploy**. Отримане посилання (`https://….vercel.app`) впишіть у `CORS_ORIGIN` на Railway і перезапустіть backend.

## 4. Перевірка

- Відкрийте посилання Vercel, знайдіть «Мавка»: має з'явитися картка.
- `DELETE` без ключа має повертати 401.

Публічне посилання додайте у звіт і фінальну презентацію.
