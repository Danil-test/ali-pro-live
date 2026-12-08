# ALI PRO Live — постоянный хостинг

Проект уже готов к деплою: Node-сервер с WebSocket, статика, Docker, blueprint для Render.

## Что нужно (один раз)

1. Аккаунт **GitHub** (бесплатный) — чтобы положить код в репозиторий.
2. Аккаунт **Render** (бесплатный) — хостинг с HTTPS и WebSocket.

Я не могу создать их за вас: нужна ваша авторизация. Дальше — 10 минут.

## Шаг 1. Репозиторий на GitHub

1. Создайте пустой репозиторий `ali-pro-live` на github.com.
2. Загрузите туда папку `C:\Users\Даня\ali-pro-live` **без** `node_modules`, `data.json`, `test-*.js` (они уже в .gitignore).

Можно через GitHub Desktop или веб-интерфейс «Add file → Upload files».

## Шаг 2. Деплой на Render

1. render.com → **New** → **Blueprint**.
2. Подключите GitHub и выберите репозиторий `ali-pro-live`.
3. Render сам прочитает `render.yaml` и создаст сервис.
4. Дождитесь статуса **Live**. Адрес будет вида:
   `https://ali-pro-live.onrender.com`

Проверка: откройте `https://ali-pro-live.onrender.com/health` — должно быть
`{"ok":true,...}`.

## Шаг 3. Подключить приложение к новому адресу

**Быстро, без пересборки:** откройте приложение → **Настройки → Сервер** →
вставьте `https://ali-pro-live.onrender.com` → «Сохранить» → «Переподключить».

**Для APK навсегда:** в двух файлах заменить адрес и пересобрать:

- `public/config.js` → `window.ALI_DEFAULT_SERVER = 'https://ali-pro-live.onrender.com';`
- `tools\apk-build\java\com\alipro\messenger\MainActivity.java` → `REMOTE_URL`

Затем запустить сборку:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\Public\alipro-build\build.ps1"
```

Готовый APK появится на рабочем столе (`ALI-PRO-Messenger-2.0.apk`).

## Важно про бесплатный тариф Render

- Сервис **засыпает** после ~15 минут без запросов. Первый заход после сна
  занимает 30–60 секунд — это нормально.
- Диск эфемерный: история сообщений может очиститься при перезапуске.
  Для постоянного хранения подключите Render Disk и переменную
  `DATA_FILE=/var/data/data.json`.
- WebSocket на Render работает без дополнительных настроек.

## Звонки

Реализованы настоящие WebRTC-звонки (аудио и видео) через ваш сервер:

- сигнализация идёт по тому же WebSocket (`/ws`);
- медиа — напрямую между устройствами (P2P);
- ICE: Google STUN + публичный TURN openrelay (для сложных NAT).

Если звонок не соединяется в мобильной сети, нужен собственный TURN-сервер
(например, coturn). Это единственное ограничение.

## Альтернативы Render

- **Railway**: New Project → Deploy from GitHub → сервис Node, PORT выдаётся автоматически.
- **Fly.io**: `fly launch` (нужен flyctl) → `fly deploy`.
- **Свой VPS**: `docker build -t alipro . && docker run -p 8000:8000 alipro`,
  затем reverse-proxy (Caddy/Nginx) с HTTPS.

Везде сервер один и тот же: `node server.js`.
