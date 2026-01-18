# Time Tracker

### Технологічний стек

**Frontend:**
- **Next.js 15** - React фреймворк з файловою системою маршрутизації
- **React 19** - Бібліотека для розробки користувацьких інтерфейсів
- **TypeScript** - Типізація для JavaScript
- **Tailwind CSS** - Утиліти для швидкої розробки інтерфейсів
- **React Hook Form** - Управління формами з мінімальними ре-рендерами
- **Zod** - Валідація схем та даних
- **Axios/Fetch API** - HTTP клієнт для спілкування з backend

**Backend:**
- **NestJS** - Прогресивний Node.js фреймворк
- **Prisma ORM** - Сучасний ORM для роботи з БД
- **SQLite** - Легка реляційна БД для розробки
- **TypeScript** - Типізація для Node.js

### Структура проекту

```
Time-tracker/
├── frontend/                 # Next.js додаток
│   ├── src/
│   │   ├── app/             # App Router (Next.js 13+)
│   │   │   ├── page.tsx     # Головна сторінка
│   │   │   ├── layout.tsx   # Основний макет
│   │   ├── components/      # React компоненти
│   │   │   ├── TimeEntryForm.tsx  # Форма додавання записів
│   │   │   ├── EntryList.tsx      # Список записів
│   │   ├── lib/
│   │   │   ├── api.ts       # API функції для спілкування з backend
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── next.config.ts
│
├── backend/                  # NestJS додаток
│   ├── src/
│   │   ├── main.ts          # Точка входу, налаштування CORS
│   │   ├── app.module.ts    # Основний модуль
│   │   ├── entries/         # Модуль для записів часу
│   │   │   ├── entries.controller.ts
│   │   │   ├── entries.module.ts
│   │   │   ├── service.ts
│   │   │   ├── dto/
│   │   │   │   ├── create-entry.dto.ts
│   │   ├── prisma/
│   │   │   ├── prisma.service.ts
│   ├── prisma/
│   │   ├── schema.prisma    # Схема БД
│   │   ├── migrations/      # Міграції БД
│   ├── package.json
│   ├── tsconfig.json
│
├── README.md
```

### Архітектурні рішення

**Frontend:**
- Використання **Client Components** для форм і списків для кращої взаємодії
- **React Hook Form** для оптимізації ре-рендерів форми
- **Zod** для типобезпечної валідації на клієнтській стороні
- **Error Handling** з відображенням помилок користувачеві

**Backend:**
- **Модульна архітектура** з NestJS (EntriesModule, PrismaService)
- **DTO** для валідації вхідних даних
- **Dependency Injection** для управління залежностями
- **CORS** включений для спілкування з frontend

**База даних:**
- **SQLite** для простоти розробки
- **Prisma** для типобезпечної роботи з БД
- **Міграції** для контролю версій схеми

### Встановлення залежностей

1. **Backend:**
```bash
cd backend
npm install
```

2. **Frontend:**
```bash
cd frontend
npm install
```

### Налаштування бази даних

1. **Інспект та запуск міграцій:**
```bash
cd backend
npx prisma migrate dev --name init
```

Це створить SQLite базу даних (`dev.db`) та застосує всі міграції.

2. **(Опціонально) Перегляд БД в Prisma Studio:**
```bash
cd backend
npx prisma studio
```

### Запуск серверів розробки

**Термінал 1 - Backend (порт 3030):**
```bash
cd backend
npm run start:dev
```

**Термінал 2 - Frontend (порт 3000):**
```bash
cd frontend
npm run dev
```

Потім відкрийте в браузері: **http://localhost:3000**

## 📝 API Endpoints

### Записи часу

- **GET** `/entries` - Отримати всі записи
- **POST** `/entries` - Створити новий запис

**Приклад тіла POST запиту:**
```json
{
  "date": "2026-01-18T00:00:00Z",
  "project": "Viso Internal",
  "hours": 8.5,
  "description": "Розробка фіч для Time Tracker"
}
```

## 🛠️ Розробка

### Основні команди

**Backend:**
```bash
npm run start:dev     # Запуск з hot-reload
npm run build         # Білд для продакшену
npm run start         # Запуск білда
npm run test          # Запуск тестів
```

**Frontend:**
```bash
npm run dev           # Запуск dev сервера
npm run build         # Білд для продакшену
npm run start         # Запуск білда
npm run lint          # ESLint перевірка
```

## 📚 Технічні деталі

### Валідація даних

**Frontend:**
- React Hook Form + Zod для клієнтської валідації
- Повідомлення про помилки відображаються під полями

**Backend:**
- NestJS ValidationPipe для автоматичної валідації
- DTO схеми для типізації

### Обробка помилок

- **Frontend:** Перехоплює помилки API, показує користувачеві в alert
- **Backend:** Exception Handler логує помилки, повертає HTTP статус коди

### CORS

Backend налаштований для прийму запитів від `http://localhost:3000` (frontend).

## 📦 Залежності

**Frontend:**
- `next` - Next.js фреймворк
- `react`, `react-dom` - React бібліотека
- `react-hook-form` - Управління формами
- `@hookform/resolvers` - Інтеграція Zod з React Hook Form
- `zod` - Валідація схем
- `tailwindcss` - CSS фреймворк

**Backend:**
- `@nestjs/core` - NestJS ядро
- `@nestjs/common` - Утиліти NestJS
- `@prisma/client` - Prisma клієнт
- `typescript` - TypeScript