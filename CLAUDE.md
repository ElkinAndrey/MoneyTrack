# MoneyTrack

Веб-приложение для учёта финансов. React + TypeScript + Vite + Ant Design (antd), методология Feature-Sliced Design (FSD).

## Команды

- `npm run dev` — dev-сервер (http://localhost:5173)
- `npm run build` — проверка типов + production-сборка
- `npm run deploy` — сборка и публикация сайта в репозиторий `ElkinAndrey/MoneyTrackBuild` (скрипт `scripts/deploy.mjs`, требует чистого рабочего дерева); сайт — https://elkinandrey.github.io/MoneyTrackBuild/
- `npm run typecheck` — только проверка типов
- `npm run lint` — ESLint
- `npm run format` — Prettier для всего проекта
- `npm run format:check` — проверка форматирования без записи

После изменений запускать `npm run typecheck && npm run lint`. Перед коммитом — `npm run format`.

## PWA

Подключено через `vite-plugin-pwa` в `vite.config.ts`: манифест и сервис-воркер (офлайн-кэш, автообновление) генерируются при сборке. Иконки лежат в `public/icons/`. Сервис-воркер работает только в production-сборке — проверить можно через `npm run preview`.

## Данные

Локальная база IndexedDB `money-track` (хранилища `transactions`, `categories`), открывается только через `@shared/api`. Данные пользователя живут в браузере, синхронизации нет.

Категории редактирует пользователь: стандартный набор создаётся при первом открытии (`src/entities/category/config/defaults.ts`), дальше источник правды — база. Значок хранится ключом из реестра `config/icons.ts`, компонент значка получать через `CategoryGlyph`. Категории «Другое» нельзя удалять — в них переходят операции удалённых категорий.

## Структура (FSD)

Слои в `src/`, импортировать можно только сверху вниз (на тот же слой или ниже):

```
app/      — корень приложения, провайдеры, глобальные стили
pages/    — страницы
widgets/  — крупные самостоятельные блоки
features/ — пользовательские действия (auth, add-transaction, ...)
entities/ — бизнес-сущности (transaction, account, category, ...)
shared/   — переиспользуемое без бизнес-логики (ui, api, lib, config)
```

Внутри слоя — сегменты `ui`, `model`, `api`, `lib`, `config`; на нижнем уровне группировка по сущности/фиче:
`src/<layer>/<slice>/ui/<Component>/` + `index.ts`.

Правила:

- Наружу слой отдаёт только `index.ts` (public API). Импортировать внутренности чужого слайса (`@features/auth/ui/...`) нельзя — только через его `index.ts`.
- Свой слайс импортировать через относительный путь (`./ui/HomePage`), чужой — через алиас.
- Слой или сегмент, которого ещё нет, создаётся по необходимости; пустые папки не оставлять.

## Алиасы

`@` → `src`, а также по алиасу на слой: `@app`, `@pages`, `@widgets`, `@features`, `@entities`, `@shared`.
Пример: `import { HomePage } from '@pages/home'`. Алиасы заданы в двух местах — `tsconfig.app.json` и `vite.config.ts`; менять синхронно.

## Соглашения

- Компоненты — именованные экспорты функций (`export function HomePage`), без `React.memo`/`useMemo`/`useCallback` без замеров.
- Файлы компонентов — `PascalCase.tsx`, остальные — `camelCase`. Один компонент — одна папка.
- Ant Design — основной источник UI; свои стили и компоненты — только когда в antd нет подходящего. Локализация и тема — в `src/app/App.tsx`.
- Типы импортировать через `import type`. Без `any`.
- Prettier: одинарные кавычки, точки с запятой, ширина 100.
- Тексты интерфейса — на русском.
