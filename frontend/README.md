# Hebrew — фронтенд

Веб-приложение для изучения иврита. Открывается по ссылке в браузере телефона,
его можно установить на главный экран как обычное приложение (PWA).

## Стек

Сейчас подключены: TypeScript, React, Vite, PWA, Tailwind, React Router, i18next.
Остальное добавим по мере надобности.

| Что | Чем | Зачем |
|---|---|---|
| Язык | TypeScript | Типы для слов, уроков и ответов API |
| UI | React 19 | Компонентный подход, большая экосистема |
| Сборка | Vite | Быстрый dev-сервер, доступ с телефона по локальной сети |
| PWA | vite-plugin-pwa | Установка на главный экран, работа офлайн |
| Стили | Tailwind CSS | Mobile-first вёрстка, поддержка RTL (`rtl:` варианты) |
| Роутинг | React Router 7 | Экраны приложения |
| Локализация | i18next + react-i18next | Интерфейс на русском и английском |
| Данные с сервера | TanStack Query | Кэш, повторные запросы, офлайн-режим |
| Локальное состояние | Zustand | Прогресс, настройки |
| Локальное хранилище | IndexedDB (Dexie) | Словарь и прогресс офлайн |
| Озвучка | Web Speech API / аудиофайлы | Произношение слов |
| Тесты | Vitest + Testing Library | Юнит- и компонентные тесты |

## Иврит в интерфейсе

- Текст на иврите выводится в элементах с `dir="rtl"` и `lang="he"`.
- Шрифт с поддержкой огласовок (никуд), например Noto Sans Hebrew / Frank Ruhl Libre.
- Интерфейс (меню, кнопки) остаётся LTR на языке пользователя.

## Требования

- Node.js 20+ (проект на Vite 6, потому что он работает на Node 20.5; для Vite 7 нужен Node 20.19+)
- npm

## Запуск

```bash
npm install
npm run dev        # dev-сервер на http://localhost:5173
npm run build      # проверка типов + production-сборка в dist/
npm run preview    # просмотр сборки
npm run typecheck  # только проверка типов
```

### Открыть с телефона в локальной сети

```bash
npm run dev
```

Dev-сервер уже слушает все сетевые интерфейсы (`server.host: true`), поэтому Vite покажет адрес вида `http://192.168.x.x:5173` — откройте его в браузере
телефона (телефон и компьютер в одной Wi-Fi сети).

Для проверки PWA (установка, service worker) нужен HTTPS: используйте
`npm run build && npm run preview -- --host` через туннель (например, Cloudflare
Tunnel или ngrok) или задеплойте превью.

## Деплой

`.github/workflows/deploy-frontend.yml` при пуше в `main` (или вручную из вкладки
Actions) собирает фронт, копирует `dist/` на сервер в `/var/www/hebrew` и
запускает nginx. При первом деплое nginx устанавливается автоматически.

Секреты репозитория (Settings → Secrets and variables → Actions):

| Секрет | Что это |
|---|---|
| `SSH_HOST` | IP сервера |
| `SSH_PRIVATE_KEY` | Приватный ключ для деплоя |
| `SSH_KNOWN_HOSTS` | Вывод `ssh-keyscan -t ed25519 <IP>` |

Адрес бэкенда, когда появится, задаётся там же переменной (Variables) `VITE_API_URL`.

Конфиг `deploy/nginx.conf` ставится только при первом деплое, дальше его нужно
менять на сервере: `/etc/nginx/sites-available/hebrew`.

## Конфигурация

| Переменная | Описание | Пример |
|---|---|---|
| `VITE_API_URL` | Адрес бэкенда | `https://api.example.com` |

## Локализация (RU / EN)

Интерфейс поддерживает русский и английский (i18next + react-i18next).

- Язык определяется по сохранённому выбору (`localStorage.lang`), затем по языку
  браузера, по умолчанию английский.
- Переключатель RU/EN находится в шапке; `<html lang>` обновляется автоматически.
- Переводы: `src/shared/i18n/locales/ru.json` и `en.json`. Ключи типизированы:
  опечатка в `t('...')` ломает сборку.

Новый язык: добавьте JSON в `locales/`, подключите его в `resources` и
`SUPPORTED_LANGUAGES` в `src/shared/i18n/index.ts`.

## Экраны

| Путь | Экран |
|---|---|
| `/` | Главное меню |
| `/infinitives` | Инфинитивы (заглушка) |
| `/colors` | Цвета: меню раздела |
| `/colors/review` | Повторение: цвета с чёрной обводкой и транскрипцией |
| `/colors/conjugation` | Спряжения: формы по родам и числам |
| `/colors/quiz` | Самопроверка: «слово → цвет» и «цвет → слово», 6 вариантов |
| `/colors/phrases` | Фразы: выбор формы цвета (род/число) и список предметов |

Данные о цветах (слова, формы, транскрипция RU/EN) лежат в
`src/features/colors/data.ts`, предметы и фразы — в `src/features/colors/phrases.ts`.

Новый пункт меню: добавьте элемент в `MENU_ITEMS` (`src/pages/HomePage.tsx`),
маршрут в `src/app/App.tsx` и ключи `menu.<key>.title` / `menu.<key>.description`
в оба файла переводов.

## Структура

```
src/
  app/          # App (роутинг), Layout (шапка, safe-area)
  pages/        # экраны: HomePage, InfinitivesPage
  features/
    colors/     # раздел «Цвета»: данные и экраны
  shared/
    i18n/       # настройка i18next и переводы
    lib/        # утилиты (shuffle, useLang)
    ui/         # общие компоненты (LanguageSwitcher, MenuCard, PageHeader)
  index.css     # Tailwind и тема
  main.tsx      # точка входа
public/
  icons/        # иконка PWA
```

Позже появится `api/` (клиент бэкенда).
