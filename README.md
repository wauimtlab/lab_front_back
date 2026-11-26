# Фронтенд «Культурный гид»

React + Vite. Данные пока берутся из mock-API (`src/api/mockApi.js`), позже его заменит запрос к бэкенду.

## Запуск

```bash
cd frontend
npm install
npm run dev
```

Откроется http://localhost:5173.

## Структура

- `src/components/`: Header, Sidebar, Layout, Loader, ExhibitCard, ChatInterface
- `src/pages/`: HomePage, ChatPage, ExhibitsPage, ExhibitPage
- `src/data/mockData.js`: экспонаты и ответы чата
- `src/api/mockApi.js`: имитация запросов с задержкой
- `src/styles/main.css`: глобальные стили

## Проверка

- Навигация между разделами работает.
- Поиск на странице экспонатов фильтрует карточки (по названию, автору, эпохе, стилю, теме).
- Страница экспоната показывает описание и характеристики.
- Чат: сообщение пользователя появляется сразу, ответ ИИ через 0.8 с.
