# Stekma Studio

Сайт студии Stekma Studio (Next.js static export, 7 языков). Правила дизайна и SEO: `design-system/MASTER.md`.

## Локальный запуск

```bash
npm ci
npm run dev
```

## Сборка

```bash
npm run build
```

Статический вывод — папка `out/` (`output: "export"`).

## Render

В репозитории есть `render.yaml` (Blueprint): static site, publish path `out`.

1. Запушьте `main` на GitHub.
2. В [Render Dashboard → Blueprints](https://dashboard.render.com/blueprints) подключите репозиторий **или** создайте Static Site вручную:
   - Build: `npm ci && npm run build`
   - Publish: `out`
3. Сайт: `https://stekma-studio.onrender.com`, деплой при каждом пуше в `main`.

Старый адрес `https://vcore-labs.onrender.com` собирается из того же кода с переменной `MOVED_TO=https://stekma-studio.onrender.com`: скрипт `scripts/moved.mjs` отправляет каждую страницу на новый адрес. Сервис `vcore-labs` не удалять, пока на него есть ссылки.
