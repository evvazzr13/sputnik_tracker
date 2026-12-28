# Инструкция по запуску «Спутник Трекер»

## Шаг 1 — Создать проект в Firebase

1. Перейдите на https://console.firebase.google.com
2. Нажмите «Добавить проект», введите название (например, «sputnik-tracker»)
3. Analytics можно отключить — нажмите «Создать проект»

## Шаг 2 — Включить Authentication

1. В левом меню выберите **Authentication → Начать**
2. Перейдите на вкладку **Способы входа**
3. Включите **Электронная почта и пароль**

## Шаг 3 — Создать базу данных Firestore

1. В левом меню выберите **Firestore Database → Создать базу данных**
2. Выберите режим **Тест** (production можно настроить позже)
3. Выберите регион (например, `europe-west3` — Франкфурт)

## Шаг 4 — Настроить правила Firestore

В разделе Firestore → Правила вставьте следующее:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Пользователи могут читать свой профиль
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null;
    }
    
    // Команды — все авторизованные могут читать
    match /teams/{teamId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // Дети — все авторизованные могут читать и писать
    match /children/{childId} {
      allow read, write: if request.auth != null;
    }
    
    // Посещаемость
    match /attendance/{attId} {
      allow read, write: if request.auth != null;
    }
    
    // Планы дня
    match /dayPlans/{planId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    match /dayPlanDrafts/{planId} {
      allow read, write: if request.auth != null;
    }
    
    match /fixedBlocks/{blockId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

Нажмите **Опубликовать**.

## Шаг 5 — Получить конфиг Firebase

1. В Firebase Console нажмите на шестерёнку → **Настройки проекта**
2. Прокрутите вниз до раздела «Ваши приложения»
3. Нажмите иконку **</>** (Веб)
4. Введите название приложения (любое), нажмите «Зарегистрировать»
5. Скопируйте объект `firebaseConfig`

## Шаг 6 — Вставить конфиг в приложение

Откройте файл `src/firebase/config.js` и замените значения:

```js
const firebaseConfig = {
  apiKey: "ВАШЕ_ЗНАЧЕНИЕ",
  authDomain: "ВАШЕ_ЗНАЧЕНИЕ",
  projectId: "ВАШЕ_ЗНАЧЕНИЕ",
  storageBucket: "ВАШЕ_ЗНАЧЕНИЕ",
  messagingSenderId: "ВАШЕ_ЗНАЧЕНИЕ",
  appId: "ВАШЕ_ЗНАЧЕНИЕ"
}
```

## Шаг 7 — Создать первый аккаунт администратора

После деплоя приложения нужно создать первого администратора вручную через Firebase Console:

1. Перейдите в **Authentication → Пользователи → Добавить пользователя**
2. Введите email и пароль директора (или ответственного за систему)
3. Скопируйте **User UID** нового пользователя
4. Перейдите в **Firestore → Коллекции → + Начать коллекцию** → `users`
5. Добавьте документ с ID = скопированный UID и полями:
   - `email`: (string) — email пользователя
   - `fullName`: (string) — ФИО
   - `role`: (string) — `admin`
   - `adminRole`: (string) — `director`
   - `createdAt`: (timestamp) — текущее время

Все остальные аккаунты администрации создаются уже через интерфейс приложения.

## Шаг 8 — Переменные окружения

Конфигурация Firebase не хранится в исходном коде. Перед локальным запуском создайте файл `.env.local` на основе `.env.example` и заполните значения из Firebase Console:

```bash
cp .env.example .env.local
```

`.env.local` не должен попадать в Git.

## Шаг 9 — Локальный запуск

```bash
npm ci
npm run dev
```

Проверка production-сборки:

```bash
npm run build
npm run preview
```

## Шаг 10 — Деплой на Timeweb VPS через Docker

Репозиторий содержит `Dockerfile`, `docker-compose.yml` и конфигурацию Nginx с fallback на `index.html` для React Router.

На сервере:

```bash
sudo apt update
sudo apt install -y git docker.io docker-compose-plugin
sudo systemctl enable --now docker
sudo mkdir -p /opt/sputnik-tracker
sudo chown "$USER":"$USER" /opt/sputnik-tracker
cd /opt/sputnik-tracker
git clone https://github.com/evvazzr13/sputnik_tracker.git .
cd sputnik-tracker
cp .env.example .env
nano .env
```

В `.env` задайте переменные `VITE_FIREBASE_*`. Затем соберите и запустите контейнер:

```bash
docker compose up -d --build
```

Приложение будет доступно на порту 80. Для домена рекомендуется поставить перед контейнером HTTPS reverse proxy (например, Caddy или Nginx на хосте) и добавить домен в Firebase Authentication → Authorized domains.

### Важно для production

- не используйте Firestore Test Mode;
- опубликуйте проверенные правила из `firestore.rules`;
- ограничьте Firebase API key по доменам и нужным API;
- настройте HTTPS;
- не передавайте `.env` и SSH-ключи в чат или Git;
- после первой настройки создайте резервную копию Firestore.

### Альтернативы

Проект также можно задеплоить через Firebase Hosting или Vercel, но для выбранного Timeweb VPS основной сценарий — Docker + Nginx.

---

## Структура ролей

| Роль | Возможности |
|------|-------------|
| Вожатый | Управление списком своей команды, отметка посещаемости, просмотр плана дня |
| Администрация | Всё вышеперечисленное + управление командами, отчёты, план дня для всех |

Аккаунты администрации: 4 старших вожатых, 4 старших воспитателя, 2 заместителя директора, 1 директор — всего 11 аккаунтов.
