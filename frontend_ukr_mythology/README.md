# Українська міфологія — frontend

React 19 і Vite. Сторінка шукає об’єкти каталогу, показує розділи меню й детальний опис.

```
npm ci
npm run dev      # http://localhost:5173
npm run lint
npm run build
```

Адреса API задається змінною `VITE_API_URL` (приклад у `.env.example`), без неї використовується `http://localhost:3000`.
Увесь проєкт разом із базою запускає `docker compose up` з кореневої папки.
