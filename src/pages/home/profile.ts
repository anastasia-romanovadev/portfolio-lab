// Профессиональный контент из .agent/specs/resume.md; обновлять вместе с резюме.
export const experience = [
  {
    company: "InfoShell",
    period: "Октябрь 2025 — настоящее время",
    project: "Веб-приложения и сервис договоров аренды",
    description:
      "Разработка веб-приложений и промо-страниц для IT-продуктов, внутреннего сервиса для заключения договоров аренды.",
    contributions: [
      "Разрабатывала интерфейсы на Next.js и TypeScript: SSR, SSG, динамические маршруты и переиспользуемые компоненты.",
      "Выстроила Spec-Driven Development с AI-агентами, MCP и проверками качества перед ревью.",
      "Автоматизировала обновление GraphQL-схемы, стандартизировала работу с данными и обработку ошибок.",
      "Писала unit- и end-to-end тесты, оптимизировала загрузку приложения и подключение MetaMask.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "GraphQL",
      "SCSS",
      "Jest",
      "Playwright",
    ],
  },
  {
    company: "SimpleOne",
    period: "Апрель 2023 — август 2025",
    project: "Enterprise-платформа SimpleOne",
    description:
      "Платформа ITSM/ESM, SDLC, ITAM и B2B-CRM для автоматизации бизнес-процессов крупных компаний и госструктур.",
    contributions: [
      "Создала библиотеку UI-компонентов и внедрила её через Storybook.",
      "Совместно с тимлидом внедрила FSD-архитектуру и задокументировала соглашения проекта.",
      "Реализовала сценарии MVP: регистрацию, авторизацию, управление заказами и документооборот.",
      "Покрыла основные компоненты и бизнес-логику тестами Jest и React Testing Library.",
    ],
    stack: ["React", "TypeScript", "RTK Query", "SCSS", "Vite", "Jest"],
  },
  {
    company: "MediaTen",
    period: "Июнь 2021 — март 2023",
    project: "Приложение для маршрутизации заявок",
    description:
      "Обработка и маршрутизация заявок внутри крупной сети дистрибьюторов.",
    contributions: [
      "Разрабатывала адаптивные интерфейсы по макетам Figma: личный кабинет, карточки заявок и форму создания клиента.",
      "Реализовала клиентскую валидацию форм и понятные сообщения об ошибках.",
      "Устраняла кроссбраузерные ошибки в Chrome, Firefox и Safari.",
    ],
    stack: ["JavaScript", "TypeScript", "React", "Webpack", "Git"],
  },
];

export const skillGroups = [
  {
    title: "Языки и вёрстка",
    items: [
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "SCSS / Sass",
      "BEM",
      "Адаптивная вёрстка",
    ],
  },
  {
    title: "Интерфейсы и данные",
    items: [
      "React",
      "Next.js",
      "Redux Toolkit",
      "RTK Query",
      "RxJS",
      "REST API",
      "GraphQL",
      "Storybook",
    ],
  },
  {
    title: "Тестирование и качество",
    items: [
      "Jest",
      "React Testing Library",
      "Playwright",
      "ESLint",
      "Prettier",
      "SonarQube",
    ],
  },
  {
    title: "Инструменты и процессы",
    items: [
      "Vite",
      "Webpack",
      "Git",
      "Figma",
      "Jenkins",
      "FSD",
      "Accessibility",
      "Оптимизация производительности",
    ],
  },
  {
    title: "AI-assisted development",
    items: [
      "Spec-Driven Development",
      "MCP",
      "Continue",
      "Claude Code",
      "OpenCode",
      "Ollama",
      "Qwen",
    ],
  },
];

export const professionalAchievements = [
  {
    title: "На 35% меньше времени на типовые задачи",
    company: "InfoShell",
    text: "Выстроила Spec-Driven Development: спецификации и правила для AI-агента, MCP-серверы и skills для проверки качества. Спецификации и результат проходят моё ревью.",
  },
  {
    title: "2 минуты вместо 15–20",
    company: "InfoShell",
    text: "Автоматизировала обновление GraphQL-схемы и добавила проверку актуальности типов в Jenkins. Устранение дублирования уменьшило сгенерированный код примерно на 25%.",
  },
  {
    title: "+15–25 пунктов Lighthouse Performance",
    company: "InfoShell",
    text: "Использовала code splitting, dynamic import, оптимизацию изображений и кеширование. Улучшила LCP и CLS на ключевых страницах.",
  },
  {
    title: "На 30% быстрее разработка новых фич",
    company: "SimpleOne",
    text: "Создала библиотеку переиспользуемых форм, модальных окон и фильтров и внедрила её через Storybook.",
  },
  {
    title: "Покрытие тестами не ниже 80%",
    company: "InfoShell",
    text: "Писала unit-тесты на Jest с контролем качества через SonarQube и end-to-end сценарии на Playwright для ключевых пользовательских потоков.",
  },
];
