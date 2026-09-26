# Приклади API

GET http://localhost:3000/api/mythological-objects

GET http://localhost:3000/api/mythological-objects?search=Мавка

POST http://localhost:3000/api/mythological-objects
```json
{
  "name": "Мавка",
  "type": "Міфологічна істота",
  "shortDescription": "Лісова міфологічна істота українського фольклору.",
  "description": "Детальний опис персонажа...",
  "symbols": "ліс, природа",
  "myths": "Відомості про міфи та легенди...",
  "isPublished": true
}
```
