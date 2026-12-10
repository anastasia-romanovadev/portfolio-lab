## Проверки

- `npm run build` — TypeScript strict (включая тесты) и production-сборка.
- `npm run lint` и `npm run format:check` — статические проверки.
- `npm test` — Playwright: навигация, фокус, категории и настройки. Тесты сами собирают приложение и запускают preview на порту 5181. Проверяются светлая и тёмная темы на desktop и мобильном viewport с эмуляцией касаний.

По умолчанию тесты используют установленный Google Chrome. Если он отсутствует, выполните `npx playwright install chromium` и задайте `PLAYWRIGHT_CHANNEL=chromium` перед запуском. В PowerShell: `$env:PLAYWRIGHT_CHANNEL = "chromium"; npm test`. Мобильная эмуляция не заменяет проверку на физическом телефоне.
