# Интернет-магазин спортивной обуви

Полноценный интернет-магазин спортивной обуви с отдельным бэкендом и фронтендом.

## Структура проекта

### Фронтенд (Next.js)
- **Технологии**: Next.js 15, React, Tailwind CSS, shadcn/ui
- **Порт**: 3000
- **Папка**: корневая директория

### Бэкенд (Express.js)
- **Технологии**: Express.js, MongoDB, Node.js
- **Порт**: 5000
- **Папка**: `backend/`

## Установка и запуск

### 1. Установка зависимостей

#### Фронтенд
\`\`\`bash
npm install
\`\`\`

#### Бэкенд
\`\`\`bash
cd backend
npm install
\`\`\`

### 2. Настройка окружения

#### Фронтенд (.env.local)
\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:5000
BACKEND_URL=http://localhost:5000
NEXT_PUBLIC_FRONTEND_URL=http://localhost:3000
\`\`\`

#### Бэкенд (backend/.env)
\`\`\`env
MONGODB_URI=mongodb://localhost:27017/sports-shoe-store
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your-super-secret-jwt-key-here
\`\`\`

### 3. Настройка базы данных

\`\`\`bash
cd backend
npm run setup-db
npm run seed-db
\`\`\`

### 4. Запуск приложения

#### Запуск бэкенда
\`\`\`bash
cd backend
npm run dev
\`\`\`

#### Запуск фронтенда (в новом терминале)
\`\`\`bash
npm run dev
\`\`\`

## API Endpoints

### Товары
- `GET /api/products` - Список товаров с фильтрацией и пагинацией
- `GET /api/products/:id` - Детали товара

### Корзина
- `GET /api/cart/:sessionId` - Получить корзину
- `POST /api/cart` - Добавить товар в корзину
- `PUT /api/cart/:itemId` - Обновить количество товара
- `DELETE /api/cart/:itemId` - Удалить товар из корзины

### Заказы
- `GET /api/orders/:sessionId` - Получить заказы пользователя
- `POST /api/orders` - Создать новый заказ
- `GET /api/orders/order/:orderId` - Получить конкретный заказ

### Категории и поиск
- `GET /api/categories` - Получить категории
- `GET /api/categories/brands` - Получить бренды
- `GET /api/search?q=query` - Поиск товаров

## Функциональность

- ✅ Каталог товаров с фильтрацией по категориям и брендам
- ✅ Детальные страницы товаров с галереей изображений
- ✅ Корзина покупок с управлением количеством
- ✅ Система оформления заказов
- ✅ История заказов
- ✅ Поиск товаров
- ✅ Адаптивный дизайн
- ✅ Современный UI с использованием shadcn/ui

## Технические особенности

- Отдельный бэкенд на Express.js с MongoDB
- Фронтенд на Next.js с серверными компонентами
- Управление состоянием корзины через React Context
- Сессионная система для управления корзиной (без регистрации)
- Валидация форм и обработка ошибок
- Оптимизированные изображения и производительность

npm i passport passport-google-oauth20 bcryptjs jsonwebtoken express-session

