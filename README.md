# PhotoMarket Frontend

Angular 19 SPA под бэкенд на Spring Boot.

## Страницы

| URL | Описание |
|-----|----------|
| `/` | Главная — 8 рекомендуемых фотографов |
| `/search` | Поиск по городу, цене, типу съёмки |
| `/chat?userId=N` | Чат с фотографом (WebSocket) |
| `/login` | Вход |
| `/register` | Регистрация |

## Установка и запуск

```bash
npm install
npm start        # http://localhost:4200
```

Бэкенд должен быть запущен на http://localhost:8080.

## Тестовые аккаунты (из DataInitializer)

| Email | Пароль | Роль |
|-------|--------|------|
| alice@example.com | password123 | Пользователь |
| bob@example.com | password123 | Пользователь |
| ivan@photo.com | password123 | Фотограф |
| maria@photo.com | password123 | Фотограф |

## Архитектура

```
src/app/
  core/
    services/       # auth, photographer, message, websocket
    guards/         # authGuard
    interceptors/   # authInterceptor (JWT)
  models/           # PhotographerDto, MessageDto, AuthResponse
  pages/
    home/           # Главная с hero + grid
    search/         # Поиск с фильтрами и пагинацией
    chat/           # Чат (STOMP/SockJS, real-time)
    login/
    register/
  shared/components/
    navbar/                # Sticky nav с авторизацией
    photographer-card/     # Карточка с hover-overlay
    portfolio-modal/       # Модалка: галерея + кнопка «Написать»
```

## WebSocket

Подключение: `ws://localhost:8080/ws?token=<JWT>` (SockJS+STOMP).  
Отправка: `/app/chat` — `{ receiverId, content, imageUrl }`.  
Получение: `/user/queue/messages` — `MessageDto`.

## API

- `POST /api/auth/login` → `{ token }`
- `GET  /api/photographers?page=0&size=12` → `Page<PhotographerDto>`
- `GET  /api/photographers/search?city=&price=&serviceType=` → `Page<PhotographerDto>`
- `GET  /api/messages/dialog/{userId}` → `MessageDto[]`
- `POST /api/files/upload` → filename (text)
- `GET  /uploads/{filename}` → файл (публичный)
