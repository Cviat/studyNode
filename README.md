# Order Management API

Учебный REST API на Node.js + Express со слоистой архитектурой:
- routes -> controllers -> services -> repositories -> data

## Запуск

```bash
npm install
npm start
```

Сервер: `http://localhost:3000`

Swagger UI: `http://localhost:3000/api-docs`

## Эндпоинты

### Users
- `GET /users`
- `GET /users/:id`
- `POST /users`
- `DELETE /users/:id`
- `GET /users/:id/orders`
- `GET /users/:id/total`

### Orders
- `GET /orders`
- `POST /orders`
