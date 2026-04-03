/* ============================================================
   FIL AI HUB GUIDE — app.js
   SPA Router + All Data + Interactive Components
   ============================================================ */

'use strict';

/* ── NAV CONFIG ── */
const NAV = [
  { id: 'dashboard', label: 'Дашборд' },
  { id: 'stack',     label: 'Мой стек' },
  { id: 'content',   label: 'Контент-машина' },
  { id: 'razvedka',  label: 'Разведка' },
  { id: 'clients',   label: 'Клиенты' },
  { id: 'design',    label: 'Дизайн' },
  { id: 'agents',    label: 'Агент-команды' },
  { id: 'ref',       label: 'Справочник' },
];

/* ── DECISION TREE DATA ── */
const DT = {
  root: {
    q: 'Что ты хочешь сделать прямо сейчас?',
    options: [
      { label: 'Создать контент', next: 'content_type' },
      { label: 'Разведка / тренды', next: 'intel_mode' },
      { label: 'Работа с клиентом', next: 'client_type' },
      { label: 'Стратегия / анализ', next: 'strategy_type' },
      { label: 'Сайт / дизайн', next: 'design_type' },
      { label: 'Запустить агент-команду', next: 'team_type' },
    ]
  },
  content_type: {
    q: 'Какой формат контента?',
    options: [
      { label: 'Пост в Telegram', next: 'r_telegram' },
      { label: 'Reels / YouTube Shorts', next: 'r_reels' },
      { label: 'Карусель Instagram', next: 'r_carousel' },
      { label: 'Статья / GEO-текст', next: 'r_article' },
      { label: 'Контент-план на неделю', next: 'r_plan' },
      { label: 'Threads / Twitter', next: 'r_threads' },
    ]
  },
  intel_mode: {
    q: 'Что именно нужно изучить?',
    options: [
      { label: 'Полный утренний пайплайн', next: 'r_morning' },
      { label: 'Только тренды рынка', next: 'r_trends' },
      { label: 'Конкуренты', next: 'r_competitors' },
      { label: 'YouTube-каналы ниши', next: 'r_yt' },
      { label: 'Идеи контента из разведки', next: 'r_content_ideas' },
    ]
  },
  client_type: {
    q: 'Что нужно по клиенту?',
    options: [
      { label: 'Онбординг нового клиента', next: 'r_client' },
      { label: 'Стратегия под клиента', next: 'r_strategy' },
      { label: 'Боевая карточка vs конкурент', next: 'r_battlecard' },
      { label: 'Совещание экспертов по задаче', next: 'r_roundtable' },
    ]
  },
  strategy_type: {
    q: 'Какой уровень анализа нужен?',
    options: [
      { label: 'Полная маркетинг-стратегия', next: 'r_strategy' },
      { label: 'Исследование рынка', next: 'r_research' },
      { label: 'Запуск продукта GTM', next: 'r_launch' },
      { label: 'Анализ конкурентов для продаж', next: 'r_battlecard' },
      { label: 'Коллективная оценка идеи', next: 'r_roundtable' },
    ]
  },
  design_type: {
    q: 'Что нужно создать?',
    options: [
      { label: 'Сайт / лендинг', next: 'r_ds_site' },
      { label: 'UI-компоненты / дизайн-система', next: 'r_ds_ui' },
      { label: 'Брендинг / айдентика', next: 'r_ds_brand' },
      { label: 'AI-промпты для изображений', next: 'r_ds_prompts' },
      { label: 'Анимации / micro-interactions', next: 'r_ds_anim' },
    ]
  },
  team_type: {
    q: 'Какая задача для команды?',
    options: [
      { label: 'Ресёрч + анализ параллельно', next: 'r_spawn_research' },
      { label: 'Контент-кампания', next: 'r_spawn_content' },
      { label: 'Код-ревью / аудит', next: 'r_spawn_review' },
      { label: 'Дебаты по сложной проблеме', next: 'r_spawn_debate' },
    ]
  },
  // RESULTS
  r_telegram: {
    result: true,
    cmd: '/telegram [тема поста]',
    what: 'Copywriter пишет пост, применяет voice-адаптер, human-style-check. Готовит визуальный промпт если нужен.',
    example: '/telegram Почему клиенты не платят больше 30к',
    plugin: 'content-dept-fil-ai'
  },
  r_reels: {
    result: true,
    cmd: '/reels [тема]',
    what: 'Сценарий Reels/Shorts: HOOK (0-3 сек) → ОСНОВА → CTA. 45-75 сек. Нейроформулы для хука.',
    example: '/reels Три ошибки малого бизнеса с ИИ',
    plugin: 'content-dept-fil-ai'
  },
  r_carousel: {
    result: true,
    cmd: '/carousel [тема]',
    what: 'Карусель 5-8 слайдов + 4-слойные визуальные промпты для каждого слайда. Обложка-хук → контент → CTA.',
    example: '/carousel Как я снизил расходы на 40% с ИИ',
    plugin: 'content-dept-fil-ai'
  },
  r_article: {
    result: true,
    cmd: '/article [тема]',
    what: 'Статья / GEO-SEO текст. 5-уровневый анализ человечности. Типы: экспертная / технический разбор / SEO / нативная.',
    example: '/article Как малый бизнес использует ИИ в 2025',
    plugin: 'content-dept-fil-ai'
  },
  r_plan: {
    result: true,
    cmd: '/plan',
    what: 'Контент-план на 7 дней: день | платформа | тема | тип (боль/кейс/образование/продажа) | хук. Чередует типы.',
    example: '/plan',
    plugin: 'content-dept-fil-ai'
  },
  r_threads: {
    result: true,
    cmd: '/threads [тема]',
    what: 'Пост-тред для Threads / Twitter. Адаптируется под платформу, краткость, вирусный формат.',
    example: '/threads Почему я убил свой перфекционизм',
    plugin: 'content-dept-fil-ai'
  },
  r_morning: {
    result: true,
    cmd: '/morning',
    what: 'Полный пайплайн: NLM (17+ источников) + Telegram 6 каналов + Instagram Reels. ~10 мин. Топ-идея дня + план на 2 дня.',
    example: '/morning --mode quick',
    plugin: 'razvedka'
  },
  r_trends: {
    result: true,
    cmd: '/trends',
    what: 'Тренды AI/маркетинга из Reddit, HN, ProductHunt через NotebookLM. Краткий анализ за 24ч.',
    example: '/trends',
    plugin: 'razvedka'
  },
  r_competitors: {
    result: true,
    cmd: '/competitors',
    what: 'Анализ конкурентов: dmitriymarketing, productradar, zamesin + TGStat 6 каналов. Что постят, что работает.',
    example: '/competitors',
    plugin: 'razvedka'
  },
  r_yt: {
    result: true,
    cmd: '/yt-research',
    what: 'YouTube разведка: 13 EN + 6 RU каналов. Видео за 7 дней, trending форматы, темы для адаптации.',
    example: '/yt-research',
    plugin: 'razvedka'
  },
  r_content_ideas: {
    result: true,
    cmd: '/content-ideas',
    what: 'Генерирует 5+ идей контента на основе трендов и анализа конкурентов. Привязывает к твоей нише.',
    example: '/content-ideas',
    plugin: 'razvedka'
  },
  r_client: {
    result: true,
    cmd: '/setup-client',
    what: 'Онбординг клиента: 5 блоков, 30 вопросов. Создаёт папку marketing-state/[slug]/, CLAUDE.md, первый контент-оффер.',
    example: '/setup-client',
    plugin: 'fil-ai-client-setup'
  },
  r_strategy: {
    result: true,
    cmd: '/strategy [продукт/ниша]',
    what: 'Полный пайплайн: Исследование → Стратегия → Исполнение. ICP, GTM, growth loops, Hormozi-оффер.',
    example: '/strategy navirost.ru --phase research',
    plugin: 'full-stack-marketing'
  },
  r_battlecard: {
    result: true,
    cmd: '/battlecard [продукт] vs [конкурент]',
    what: 'Боевая карточка: win/lose conditions, feature comparison, objection handling, landmines, customer proof.',
    example: '/battlecard navirost vs bitrix24',
    plugin: 'full-stack-marketing'
  },
  r_roundtable: {
    result: true,
    cmd: '/roundtable [вопрос]',
    what: 'Совещание 3-4 экспертов маркетингового отдела. Директор синтезирует решение. Для спорных стратегических вопросов.',
    example: '/roundtable Стоит ли нам идти в B2C или оставаться в B2B',
    plugin: 'marketing-otdel'
  },
  r_research: {
    result: true,
    cmd: '/research [ниша]',
    what: 'Глубокое исследование рынка: размер, сегменты, JTBD, ICP, конкуренты. Фаза 1 маркетинг-пайплайна.',
    example: '/research SaaS для малого бизнеса в РФ',
    plugin: 'full-stack-marketing'
  },
  r_launch: {
    result: true,
    cmd: '/launch [продукт]',
    what: 'GTM-план запуска продукта: target segment, channels, motions, growth loops, launch checklist.',
    example: '/launch navirost v2.0',
    plugin: 'full-stack-marketing'
  },
  r_ds_site: {
    result: true,
    cmd: '/ds сделай лендинг для [описание]',
    what: 'Design Studio: UX Architect (структура) → UI Designer (компоненты) → Whimsy Injector (анимации). Полный сайт HTML/CSS/JS.',
    example: '/ds лендинг для консалтинга Кати, тема: бизнес-архитектура',
    plugin: 'design-studio'
  },
  r_ds_ui: {
    result: true,
    cmd: '/ds нужны UI-компоненты для [описание]',
    what: 'UI Designer создаёт дизайн-систему, компоненты, pixel-perfect реализацию с WCAG AA.',
    example: '/ds карточки услуг для сайта консалтинга',
    plugin: 'design-studio'
  },
  r_ds_brand: {
    result: true,
    cmd: '/ds создай бренд-гайдлайн для [описание]',
    what: 'Brand Guardian: айдентика, палитра, типографика, тон голоса, гайдлайн для всех платформ.',
    example: '/ds бренд-гайдлайн для navirost.ru',
    plugin: 'design-studio'
  },
  r_ds_prompts: {
    result: true,
    cmd: '/ds генерируй промпты для [описание]',
    what: 'Inclusive Visuals: AI-промпты для Midjourney/Sora без стереотипов. 4-слойный формат.',
    example: '/ds промпты для обложек постов в нише бизнес+ИИ',
    plugin: 'design-studio'
  },
  r_ds_anim: {
    result: true,
    cmd: '/ds добавь анимации для [описание]',
    what: 'Whimsy Injector: micro-interactions, CSS анимации, easter eggs, staggered reveals. Один запоминающийся момент.',
    example: '/ds анимации для hero-секции лендинга',
    plugin: 'design-studio'
  },
  r_spawn_research: {
    result: true,
    cmd: '/spawn-team 3 sonnet [задача исследования]',
    what: 'Команда: Researcher + Analyst + Critic. Параллельный ресёрч, синтез, критика. Результат в /tmp/.',
    example: '/spawn-team 3 sonnet ресёрч конкурентов navirost по ценам и фичам',
    plugin: 'agent-teams-pro'
  },
  r_spawn_content: {
    result: true,
    cmd: '/spawn-team 4 sonnet контент-кампания [тема]',
    what: 'Команда: Стратег + Копирайтер + Дизайнер + QA. Параллельные форматы, ревизия, итог.',
    example: '/spawn-team 4 sonnet контент-кампания запуск navirost',
    plugin: 'agent-teams-pro'
  },
  r_spawn_review: {
    result: true,
    cmd: '/spawn-team 3 sonnet код-ревью [что ревьюить]',
    what: 'Команда: Security + Performance + Tests. Параллельный аудит с разных сторон, общий отчёт.',
    example: '/spawn-team 3 sonnet код-ревью API navirost на безопасность',
    plugin: 'agent-teams-pro'
  },
  r_spawn_debate: {
    result: true,
    cmd: '/spawn-team 5 debate [вопрос/проблема]',
    what: 'Команда из 5 агентов с разными позициями. Настоящая дискуссия, финальное решение оркестратора.',
    example: '/spawn-team 5 debate первопричина низкой конверсии navirost',
    plugin: 'agent-teams-pro'
  },
};

/* ── PLUGINS DATA ── */
const PLUGINS = {
  content: [
    {
      name: 'content-dept-fil-ai',
      version: 'v5.3.5',
      desc: 'Фабрика Контента: 7 агентов (Copywriter, Marketer, Designer, Voice Adapter, Human Style Check...). Все форматы.',
      cmds: ['/telegram', '/reels', '/article', '/plan', '/carousel', '/threads', '/audit', '/hooks'],
      color: 'accent',
    },
    {
      name: 'full-stack-marketing',
      version: 'v1.0.0',
      desc: 'Полный маркетинг-пайплайн: исследование → ICP → стратегия → GTM → Hormozi-оффер → battlecard.',
      cmds: ['/strategy', '/research', '/battlecard', '/launch'],
      color: 'blue',
    },
    {
      name: 'razvedka',
      version: 'v4.2.1',
      desc: 'Утренняя разведка через NotebookLM (17+ источников). Claude проверяет только Telegram и Instagram.',
      cmds: ['/morning', '/trends', '/competitors', '/yt-research', '/content-ideas', '/digest', '/setup'],
      color: 'orange',
    },
    {
      name: 'reels-campaign',
      version: 'v1.0.0',
      desc: 'Рилс-кампании: идеация, ME-пакет, продакшн. Полный цикл от идеи до контент-пакета.',
      cmds: ['/me-package', '/campaign-planner', '/ideation'],
      color: 'pink',
    },
    {
      name: 'marketing-otdel',
      version: 'v1.0.0',
      desc: 'Виртуальный маркетинг-отдел: Директор + 12 экспертов. ЦА, офферы, воронки, личный бренд.',
      cmds: ['/roundtable'],
      color: 'purple',
    },
  ],
  agents: [
    {
      name: 'agent-teams-pro',
      version: 'v1.3.0',
      desc: 'Agent Teams Pro: ЦЕЛЬ+получатели в промптах, plan approval mode, QA revision loop.',
      cmds: ['/spawn-team', '/manage-team', '/team-patterns'],
      color: 'accent',
    },
    {
      name: 'design-studio',
      version: 'v1.0.0',
      desc: 'Команда 7 дизайн-специалистов: UI Designer, UX Architect, Brand Guardian, UX Researcher, Visual Storyteller, Inclusive Visuals, Whimsy Injector.',
      cmds: ['/ds'],
      color: 'pink',
    },
    {
      name: 'fil-ai-client-setup',
      version: 'v1.0.0',
      desc: 'Онбординг клиента: интервью 5 блоков 30 вопросов → brand файлы → marketing-state → HANDOFF.md.',
      cmds: ['/setup-client'],
      color: 'green',
    },
    {
      name: 'agents-pro',
      version: 'v0.1.0',
      desc: 'Мультиагентные паттерны: аудит промптов, дизайн агентных систем.',
      cmds: ['/agent-audit', '/agent-design'],
      color: 'blue',
    },
  ],
  infra: [
    {
      name: 'context-master',
      version: 'v0.1.0',
      desc: 'Управление контекстом. Проверяет что загружено, что потеряно, как оптимизировать.',
      cmds: ['/context-check'],
      color: 'blue',
    },
    {
      name: 'self-improving',
      version: 'v1.2.9',
      desc: 'Самоулучшение агента: фиксирует паттерны, корректирует поведение, обновляет learning/.',
      cmds: [],
      color: 'purple',
    },
    {
      name: 'memory-architect',
      version: 'v1.0',
      desc: 'Архитектура памяти: правила сохранения контекста между сессиями.',
      cmds: [],
      color: 'orange',
    },
    {
      name: 'second-brain',
      version: 'v1.0',
      desc: 'Vault management: структура Obsidian, синхронизация заметок и ресёрча.',
      cmds: [],
      color: 'accent',
    },
  ],
};

/* ── ALL COMMANDS REFERENCE ── */
const ALL_COMMANDS = [
  // Content
  { cmd: '/telegram [тема]', plugin: 'content-dept', desc: 'Пост для Telegram с визуальным промптом', category: 'Контент' },
  { cmd: '/reels [тема]', plugin: 'content-dept', desc: 'Сценарий Reels/YouTube Shorts', category: 'Контент' },
  { cmd: '/article [тема]', plugin: 'content-dept', desc: 'Статья или GEO-SEO текст', category: 'Контент' },
  { cmd: '/plan', plugin: 'content-dept', desc: 'Контент-план на 7 дней', category: 'Контент' },
  { cmd: '/carousel [тема]', plugin: 'content-dept', desc: 'Карусель Instagram + визуальные промпты', category: 'Контент' },
  { cmd: '/threads [тема]', plugin: 'content-dept', desc: 'Пост для Threads/Twitter', category: 'Контент' },
  { cmd: '/hooks [тема]', plugin: 'content-dept', desc: 'Нейроформулы хуков для контента', category: 'Контент' },
  { cmd: '/audit', plugin: 'content-dept', desc: 'Аудит существующего контента', category: 'Контент' },
  { cmd: '/onboarding', plugin: 'content-dept', desc: 'Онбординг в Фабрику Контента', category: 'Контент' },
  // Razvedka
  { cmd: '/morning', plugin: 'razvedka', desc: 'Полный утренний пайплайн разведки', category: 'Разведка' },
  { cmd: '/morning --mode quick', plugin: 'razvedka', desc: 'Быстрая разведка ~5 мин', category: 'Разведка' },
  { cmd: '/trends', plugin: 'razvedka', desc: 'Тренды рынка из AI/маркетинг источников', category: 'Разведка' },
  { cmd: '/competitors', plugin: 'razvedka', desc: 'Анализ конкурентов + TGStat', category: 'Разведка' },
  { cmd: '/yt-research', plugin: 'razvedka', desc: 'YouTube разведка 13 EN + 6 RU каналов', category: 'Разведка' },
  { cmd: '/content-ideas', plugin: 'razvedka', desc: 'Идеи контента из трендов', category: 'Разведка' },
  { cmd: '/digest', plugin: 'razvedka', desc: 'Дайджест новостей', category: 'Разведка' },
  { cmd: '/setup', plugin: 'razvedka', desc: 'Настройка NotebookLM notebooks', category: 'Разведка' },
  // Clients / Strategy
  { cmd: '/setup-client', plugin: 'fil-ai-client-setup', desc: 'Онбординг нового клиента', category: 'Клиенты' },
  { cmd: '/strategy [ниша]', plugin: 'full-stack-marketing', desc: 'Полный маркетинг-пайплайн', category: 'Стратегия' },
  { cmd: '/strategy --phase research', plugin: 'full-stack-marketing', desc: 'Только фаза исследования', category: 'Стратегия' },
  { cmd: '/strategy --fast', plugin: 'full-stack-marketing', desc: 'Быстрый старт со стратегии', category: 'Стратегия' },
  { cmd: '/battlecard [prod] vs [comp]', plugin: 'full-stack-marketing', desc: 'Боевая карточка vs конкурент', category: 'Стратегия' },
  { cmd: '/launch [продукт]', plugin: 'full-stack-marketing', desc: 'GTM-план запуска продукта', category: 'Стратегия' },
  { cmd: '/research [ниша]', plugin: 'full-stack-marketing', desc: 'Глубокое исследование рынка', category: 'Стратегия' },
  { cmd: '/roundtable [вопрос]', plugin: 'marketing-otdel', desc: 'Совещание 12 маркетинговых экспертов', category: 'Клиенты' },
  // Design
  { cmd: '/ds [задача]', plugin: 'design-studio', desc: 'Design Studio координатор → 7 агентов', category: 'Дизайн' },
  // Agents
  { cmd: '/spawn-team N [описание]', plugin: 'agent-teams-pro', desc: 'Создать команду N агентов', category: 'Агенты' },
  { cmd: '/manage-team', plugin: 'agent-teams-pro', desc: 'Управление командой агентов', category: 'Агенты' },
  { cmd: '/team-patterns', plugin: 'agent-teams-pro', desc: 'Паттерны для командной работы', category: 'Агенты' },
  { cmd: '/agent-audit', plugin: 'agents-pro', desc: 'Аудит агентного промпта', category: 'Агенты' },
  { cmd: '/agent-design', plugin: 'agents-pro', desc: 'Дизайн агентной системы', category: 'Агенты' },
  // Infra
  { cmd: '/context-check', plugin: 'context-master', desc: 'Что загружено в контекст', category: 'Инфраструктура' },
];

/* ── DESIGN STUDIO AGENTS ── */
const DS_AGENTS = [
  {
    name: 'UI Designer',
    icon: '🎨',
    color: 'accent',
    spec: 'Дизайн-системы, компоненты, pixel-perfect, WCAG',
    desc: 'Создаёт UI-компоненты, дизайн-системы, карточки, кнопки, формы. Обеспечивает WCAG AA. Задаёт визуальный язык.',
    trigger: 'UI, компоненты, дизайн-система, интерфейс, карточки, кнопки, формы',
  },
  {
    name: 'UX Architect',
    icon: '📐',
    color: 'blue',
    spec: 'CSS-архитектура, layout, dark/light theme, dev handoff',
    desc: 'Строит CSS-архитектуру, grid/flexbox layout, тёмную и светлую тему. Отвечает за структуру кода.',
    trigger: 'CSS, архитектура, вёрстка, grid, flexbox, layout, структура, тема',
  },
  {
    name: 'Brand Guardian',
    icon: '🛡️',
    color: 'orange',
    spec: 'Бренд-стратегия, айдентика, гайдлайны, голос',
    desc: 'Формирует бренд-стратегию, логотип, палитру, типографику, тон голоса. Пишет brand guidelines.',
    trigger: 'бренд, айдентика, логотип, гайдлайн, стиль, позиционирование, цвета',
  },
  {
    name: 'UX Researcher',
    icon: '🔬',
    color: 'green',
    spec: 'Пользователи, персоны, usability, исследования',
    desc: 'Строит персоны пользователей, анализирует usability, проводит исследования аудитории.',
    trigger: 'исследование, аудитория, персона, usability, анализ пользователей',
  },
  {
    name: 'Visual Storyteller',
    icon: '🎬',
    color: 'purple',
    spec: 'Визуальные нарративы, сторибординг, мультимедиа',
    desc: 'Создаёт визуальные нарративы, сторибординг, инфографику. Строит эмоциональную историю бренда.',
    trigger: 'история, нарратив, визуал, сторибординг, видео, инфографика',
  },
  {
    name: 'Inclusive Visuals',
    icon: '🌈',
    color: 'pink',
    spec: 'AI-промпты, diversity-изображения',
    desc: 'Генерирует 4-слойные промпты для Midjourney/Sora без стереотипов. Diversity и инклюзивность.',
    trigger: 'промпт, Midjourney, Sora, изображение, AI-фото, разнообразие',
  },
  {
    name: 'Whimsy Injector',
    icon: '✨',
    color: 'accent',
    spec: 'Micro-interactions, easter eggs, анимации',
    desc: 'Добавляет характер: micro-interactions, CSS анимации, easter eggs, staggered reveals. Незабываемые детали.',
    trigger: 'анимация, micro-interaction, деталь, easter egg, характер, playful',
  },
];

/* ── SPAWN TEMPLATES ── */
const SPAWN_TEMPLATES = [
  {
    title: 'Ресёрч конкурентов',
    prompt: `Создай команду агентов из 3 тиммейтов. Используй sonnet для каждого.

1. Researcher — найди 5 главных конкурентов [НИША].
   Для каждого: цены, позиционирование, ЦА, каналы.
   Сохрани в /tmp/competitors-raw.md, выведи DONE.

2. Analyst — прочитай /tmp/competitors-raw.md.
   Найди незакрытые ниши и слабые места конкурентов.
   Сохрани анализ в /tmp/competitors-analysis.md, выведи DONE.

3. Strategist — прочитай /tmp/competitors-analysis.md.
   Предложи 3 стратегических позиции для нашего продукта.
   Сохрани в /tmp/strategy-positions.md, выведи DONE.

Запускай 1 и 2 параллельно, затем 3.`,
  },
  {
    title: 'Контент-кампания',
    prompt: `Создай команду агентов из 4 тиммейтов. Используй sonnet для каждого.

1. Content Strategist — разработай 5 ключевых тем для [ТЕМА].
   Для каждой: тип контента, целевая боль, CTA.
   Сохрани в /tmp/content-themes.md, выведи DONE.

2. Copywriter — прочитай /tmp/content-themes.md.
   Напиши посты для Telegram по темам 1, 2, 3.
   Применяй human-style: без клише, живой голос.
   Сохрани в /tmp/posts-draft.md, выведи DONE.

3. Shorts Writer — прочитай /tmp/content-themes.md.
   Напиши сценарии Reels для тем 4, 5.
   HOOK (0-3с) → ОСНОВА → CTA. 60 сек макс.
   Сохрани в /tmp/reels-draft.md, выведи DONE.

4. QA Editor — прочитай /tmp/posts-draft.md и /tmp/reels-draft.md.
   Проверь: живой голос, нет штампов, есть хук, ясный CTA.
   Оцени каждый PASS/REVISE + замечания.
   Сохрани в /tmp/qa-report.md, выведи DONE.

Тиммейты 2 и 3 — параллельно после 1. Тиммейт 4 — после 2 и 3.`,
  },
  {
    title: 'QA-ревью стратегии',
    prompt: `Создай команду агентов из 3 тиммейтов. Используй sonnet для каждого.

Контекст: прочитай файл стратегии [ПУТЬ_К_ФАЙЛУ].

1. Strategy Analyst — проверь логику стратегии.
   Есть ли внутренние противоречия? Реалистичны ли KPI?
   Сохрани в /tmp/strategy-qa-logic.md, выведи DONE.

2. Customer Advocate — оцени стратегию с позиции клиента.
   Закрывает ли она реальные боли? Убедителен ли оффер?
   Сохрани в /tmp/strategy-qa-customer.md, выведи DONE.

3. Devil's Advocate — найди 5 причин, почему стратегия провалится.
   Для каждой: риск + как митигировать.
   Сохрани в /tmp/strategy-qa-risks.md, выведи DONE.

Все тиммейты параллельно.`,
  },
];

/* ── ROUTER ── */
let currentSection = 'dashboard';

function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const sec = document.getElementById('sec-' + id);
  if (sec) sec.classList.add('active');
  const navItem = document.querySelector(`[data-sec="${id}"]`);
  if (navItem) navItem.classList.add('active');
  currentSection = id;
  window.history.replaceState(null, '', '#' + id);
  window.scrollTo(0, 0);
}

/* ── COPY TO CLIPBOARD ── */
function copyText(text, el) {
  navigator.clipboard.writeText(text).then(() => {
    showToast('Скопировано: ' + text);
    if (el) {
      el.classList.add('copied');
      setTimeout(() => el.classList.remove('copied'), 1500);
    }
  });
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

/* ── DECISION TREE ENGINE ── */
let dtHistory = [];

function renderDT(nodeId) {
  const node = DT[nodeId];
  const container = document.getElementById('dt-container');
  if (!node) return;

  if (node.result) {
    container.innerHTML = `
      <div class="dt-result">
        <div class="dt-result-label">Используй эту команду</div>
        <div class="dt-result-cmd">${node.cmd}</div>
        <div class="dt-result-desc">${node.what}</div>
        <div class="cmd-group">
          <span class="cmd-pill" onclick="copyText('${node.example}', this)">
            <span>${node.example}</span>
            <span class="copy-icon">⎘</span>
          </span>
          <span class="badge badge-blue">${node.plugin}</span>
        </div>
        <div style="margin-top:16px">
          <span class="dt-reset" onclick="resetDT()">← Вернуться к началу</span>
          ${dtHistory.length > 1 ? `<span class="dt-reset" style="margin-left:16px" onclick="backDT()">← Назад</span>` : ''}
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="dt-question">${node.q}</div>
    <div class="dt-options">
      ${node.options.map(opt => `
        <div class="dt-option" onclick="selectDT('${opt.next}')">${opt.label}</div>
      `).join('')}
    </div>
    ${dtHistory.length > 0 ? `<div style="margin-top:14px"><span class="dt-reset" onclick="backDT()">← Назад</span></div>` : ''}
  `;
}

function selectDT(nodeId) {
  dtHistory.push(nodeId);
  renderDT(nodeId);
}

function resetDT() {
  dtHistory = [];
  renderDT('root');
}

function backDT() {
  dtHistory.pop();
  const prev = dtHistory.length > 0 ? dtHistory[dtHistory.length - 1] : 'root';
  renderDT(prev);
}

/* ── RENDER FUNCTIONS ── */

function renderDashboard() {
  return `
    <div class="hero">
      <div class="hero-eyebrow">FIL AI HUB</div>
      <h1 class="hero-title">Что ты можешь<br>сделать <span style="color:var(--accent)">прямо сейчас</span></h1>
      <p class="hero-sub">Персональный гид по инфраструктуре. Выбери задачу — получи точную команду.</p>
      <div class="hero-stats">
        <div class="hero-stat">
          <div class="hero-stat-num">31</div>
          <div class="hero-stat-label">плагин</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num">170</div>
          <div class="hero-stat-label">скиллов</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num">90</div>
          <div class="hero-stat-label">команд</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num">7</div>
          <div class="hero-stat-label">агентов Design</div>
        </div>
      </div>
    </div>

    <div class="grid-2" style="gap:24px">
      <div>
        <div class="label">Дерево решений</div>
        <div class="card" style="padding:24px">
          <div id="dt-container"></div>
        </div>
      </div>
      <div>
        <div class="label">Быстрые задачи</div>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${[
            { icon: '📰', title: 'Утренняя разведка', cmd: '/morning', desc: 'Запусти каждое утро — тренды, конкуренты, топ-идея' },
            { icon: '✍️', title: 'Пост в Telegram', cmd: '/telegram', desc: 'Тема → готовый пост с visual-промптом' },
            { icon: '📅', title: 'Контент-план', cmd: '/plan', desc: 'Неделя контента за 1 запрос' },
            { icon: '🎯', title: 'Стратегия клиента', cmd: '/strategy', desc: 'Полный пайплайн: ресёрч → оффер' },
            { icon: '👥', title: 'Онбординг клиента', cmd: '/setup-client', desc: '30 вопросов → готовая base' },
            { icon: '🎨', title: 'Сайт / лендинг', cmd: '/ds', desc: '7 дизайн-агентов для любого проекта' },
          ].map(item => `
            <div class="card" style="display:flex;gap:14px;align-items:center;cursor:pointer"
              onclick="copyText('${item.cmd}', this)">
              <span style="font-size:22px">${item.icon}</span>
              <div style="flex:1">
                <div class="card-title">${item.title}</div>
                <div class="card-desc">${item.desc}</div>
              </div>
              <span class="cmd-pill" style="pointer-events:none">${item.cmd} <span class="copy-icon">⎘</span></span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="label">Примеры использования по сценариям</div>
    <div class="grid-3">
      ${[
        {
          title: 'Утро понедельника',
          steps: ['/morning', '/content-ideas', '/plan'],
          desc: 'Разведка → идеи → неделя контента за 20 мин'
        },
        {
          title: 'Онбординг клиента',
          steps: ['/setup-client', '/research [ниша]', '/strategy'],
          desc: 'Интервью → исследование рынка → готовая стратегия'
        },
        {
          title: 'Запуск кампании',
          steps: ['/reels [тема]', '/telegram [тема]', '/carousel [тема]'],
          desc: 'Один инсайт → контент для всех платформ'
        },
        {
          title: 'Спорное решение',
          steps: ['/roundtable [вопрос]'],
          desc: '12 экспертов + директор → взвешенное решение'
        },
        {
          title: 'Сайт для клиента',
          steps: ['/ds лендинг для [описание]'],
          desc: 'UX Arch → UI Designer → Whimsy Injector'
        },
        {
          title: 'Анализ конкурентов',
          steps: ['/competitors', '/battlecard prod vs comp'],
          desc: 'Тактическая карта + боевая карточка для продаж'
        },
      ].map(sc => `
        <div class="card">
          <div class="card-title" style="margin-bottom:10px">${sc.title}</div>
          <div class="flow">
            ${sc.steps.map((s, i) => `
              <div class="flow-item" style="cursor:pointer" onclick="copyText('${s}')">${s}</div>
              ${i < sc.steps.length - 1 ? '<span class="flow-arrow">→</span>' : ''}
            `).join('')}
          </div>
          <div class="card-desc" style="margin-top:10px">${sc.desc}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderStack() {
  const categories = [
    { label: 'Контент и маркетинг', plugins: PLUGINS.content },
    { label: 'Агенты и дизайн', plugins: PLUGINS.agents },
    { label: 'Инфраструктура', plugins: PLUGINS.infra },
  ];

  return `
    <div class="section-header">
      <h2 class="section-title">Мой <span class="accent">стек</span></h2>
      <p class="section-desc">31 плагин · 170 скиллов · 90 команд. Всё установлено в ~/Documents/Felix/plugins/</p>
    </div>

    <div class="grid-4" style="margin-bottom:32px">
      ${[
        { num: '31', label: 'Плагинов', color: 'var(--accent)' },
        { num: '170', label: 'SKILL.md файлов', color: 'var(--blue)' },
        { num: '90', label: 'Команд (.md)', color: 'var(--purple)' },
        { num: '7', label: 'Дизайн-агентов', color: 'var(--pink)' },
      ].map(s => `
        <div class="card" style="text-align:center;padding:24px">
          <div style="font-size:36px;font-weight:900;color:${s.color};font-family:var(--mono);margin-bottom:4px">${s.num}</div>
          <div style="font-size:12px;color:var(--text-muted);text-transform:uppercase;letter-spacing:1px">${s.label}</div>
        </div>
      `).join('')}
    </div>

    ${categories.map(cat => `
      <div class="stack-category">
        <div class="stack-category-title">${cat.label}</div>
        <div class="grid-auto">
          ${cat.plugins.map(p => `
            <div class="plugin-card card-${p.color}">
              <div class="plugin-header">
                <div class="plugin-name">${p.name}</div>
                <div class="plugin-version">${p.version}</div>
              </div>
              <div class="plugin-desc">${p.desc}</div>
              <div class="cmd-group">
                ${p.cmds.map(c => `
                  <span class="cmd-pill" onclick="copyText('${c}', this)">${c} <span class="copy-icon">⎘</span></span>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('')}

    <div class="divider"></div>
    <div class="label">Все остальные плагины</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px">
      ${[
        'china-buyer v1.0', 'stop-scroll-site v0.1', 'flow-landing-project v2.0',
        'agency-agents-main', 'auto-analytics v1.0', 'plan-ceo-review v1.0',
        'ship-safe-main', 'gitagent-main', 'tender-analyzer',
        'fil-ai-obsidian v2.0', 'obsidian v1.0', 'automation-workflows v0.1',
        'gemini-superpowers', 'pm-skills-main', 'second-brain-setup',
        'symphony-desktop', 'plugin-sync-tool v1.0', 'claude-plugin-init',
      ].map(p => `<div class="plugin-tag">${p.split(' ')[0]}<span>${p.split(' ')[1] || ''}</span></div>`).join('')}
    </div>
  `;
}

function renderContent() {
  return `
    <div class="section-header">
      <h2 class="section-title"><span class="accent">Контент-машина</span></h2>
      <p class="section-desc">Фабрика Контента v5.3.5 + Full-Stack Marketing. Все форматы, все платформы, один голос.</p>
    </div>

    <div class="tip-box">
      <strong>Как работает:</strong> Каждая команда активирует нужного агента (Copywriter, Marketer, Designer), читает твои brand-файлы, применяет voice-адаптер и human-style-check. Результат в output/content/.
    </div>

    <div class="label">Команды контент-машины</div>
    <div class="grid-2" style="margin-bottom:32px">

      <div class="card card-accent">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
          <span style="font-size:20px">✍️</span>
          <div>
            <div class="card-title">/telegram [тема]</div>
            <span class="badge badge-accent">Copywriter</span>
          </div>
        </div>
        <p class="card-desc">Читает brand/voice-style.md, corrections.md, telegram-rules.md. Применяет voice-адаптер + human-style. Если нужен визуал — генерирует 4-слойный промпт для обложки.</p>
        <div class="cmd-group" style="margin-top:12px">
          <span class="cmd-pill" onclick="copyText('/telegram Почему клиенты не платят 100к', this)">/telegram Почему клиенты не платят 100к ⎘</span>
        </div>
      </div>

      <div class="card card-pink">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
          <span style="font-size:20px">🎬</span>
          <div>
            <div class="card-title">/reels [тема]</div>
            <span class="badge badge-pink">Copywriter</span>
          </div>
        </div>
        <p class="card-desc">Сценарий 45-75 сек. Структура: HOOK (0-3 сек нейроформула) → ОСНОВА → CTA. Читает references/hooks.md + neuromarketing.md. Human-style обязателен.</p>
        <div class="cmd-group" style="margin-top:12px">
          <span class="cmd-pill" onclick="copyText('/reels Три ошибки бизнеса с ИИ', this)">/reels Три ошибки бизнеса с ИИ ⎘</span>
        </div>
      </div>

      <div class="card card-purple">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
          <span style="font-size:20px">🖼️</span>
          <div>
            <div class="card-title">/carousel [тема]</div>
            <span class="badge badge-purple">Copywriter + Designer</span>
          </div>
        </div>
        <p class="card-desc">5-8 слайдов: обложка-хук → контент → CTA. ПЛЮС: 4-слойный визуальный промпт для КАЖДОГО слайда (ФОН + ЭКСПЕРТ + ИНФОГРАФИКА + ТЕКСТ). Гейт: однострочный промпт → REJECT.</p>
        <div class="cmd-group" style="margin-top:12px">
          <span class="cmd-pill" onclick="copyText('/carousel Как я сэкономил 40% с ИИ', this)">/carousel Как я сэкономил 40% с ИИ ⎘</span>
        </div>
      </div>

      <div class="card card-blue">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
          <span style="font-size:20px">📝</span>
          <div>
            <div class="card-title">/article [тема]</div>
            <span class="badge badge-blue">Copywriter</span>
          </div>
        </div>
        <p class="card-desc">Статья или GEO-SEO текст. Типы: экспертная / технический разбор / GEO-SEO / нативная. 5-уровневый анализ человечности после написания. Читает references/article.md + seo-blog-writer.md.</p>
        <div class="cmd-group" style="margin-top:12px">
          <span class="cmd-pill" onclick="copyText('/article Как ИИ меняет малый бизнес 2025', this)">/article Как ИИ меняет малый бизнес 2025 ⎘</span>
        </div>
      </div>

      <div class="card card-orange">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
          <span style="font-size:20px">📅</span>
          <div>
            <div class="card-title">/plan</div>
            <span class="badge badge-orange">Marketer</span>
          </div>
        </div>
        <p class="card-desc">Контент-план на 7 дней. Читает audience.md, offer-core.md, active-context.md, patterns.md. Формат: день | платформа | тема | тип | хук. Чередует типы (боль/кейс/образование/продажа).</p>
        <div class="cmd-group" style="margin-top:12px">
          <span class="cmd-pill" onclick="copyText('/plan', this)">/plan ⎘</span>
        </div>
      </div>

      <div class="card card-green">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
          <span style="font-size:20px">🐦</span>
          <div>
            <div class="card-title">/threads [тема]</div>
            <span class="badge badge-green">Copywriter</span>
          </div>
        </div>
        <p class="card-desc">Пост для Threads / Twitter / X. Краткость, вирусный формат, адаптация голоса под платформу. Применяет те же brand-файлы.</p>
        <div class="cmd-group" style="margin-top:12px">
          <span class="cmd-pill" onclick="copyText('/threads Убил свой перфекционизм и заработал', this)">/threads Убил перфекционизм и заработал ⎘</span>
        </div>
      </div>

    </div>

    <div class="divider"></div>
    <div class="label">Полный пайплайн создания контента</div>
    <div class="step-list">
      ${[
        { n: '1', t: 'Инициализация проекта', d: 'Запусти /onboarding — Claude прочитает все brand-файлы и подготовит контекст' },
        { n: '2', t: 'Разведка и идеи', d: 'Запусти /morning или /content-ideas чтобы получить актуальные темы из трендов' },
        { n: '3', t: 'Контент-план', d: 'Запусти /plan — получи неделю с темами, форматами, хуками' },
        { n: '4', t: 'Создание контента', d: 'По плану: /telegram, /reels, /carousel, /article. Каждый читает brand-файлы автоматически' },
        { n: '5', t: 'Аудит', d: 'Запусти /audit чтобы проверить соответствие голосу и стилю' },
      ].map(s => `
        <div class="step-item">
          <div class="step-num">${s.n}</div>
          <div class="step-content">
            <div class="step-title">${s.t}</div>
            <div class="step-desc">${s.d}</div>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="divider"></div>
    <div class="label">Reels-кампании (reels-campaign plugin)</div>
    <div class="grid-3">
      ${[
        { cmd: '/me-package', icon: '📦', desc: 'Полный ME-пакет для Reels: скрипты, обложки, CTA под одну кампанию' },
        { cmd: '/campaign-planner', icon: '🗓️', desc: 'Планировщик Reels-кампании: таймлайн, темы, частота, цели' },
        { cmd: '/ideation', icon: '💡', desc: 'Генерация идей для Reels из трендов и конкурентного анализа' },
      ].map(c => `
        <div class="card">
          <span class="card-icon">${c.icon}</span>
          <div class="card-title">${c.cmd}</div>
          <div class="card-desc">${c.desc}</div>
          <div class="cmd-group">
            <span class="cmd-pill" onclick="copyText('${c.cmd}', this)">${c.cmd} ⎘</span>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderRazvedka() {
  return `
    <div class="section-header">
      <h2 class="section-title"><span class="accent">Разведка</span></h2>
      <p class="section-desc">razvedka v4.2.1 — NLM делает тяжёлую работу (17+ источников). Claude проверяет Telegram и Instagram.</p>
    </div>

    <div class="info-box">
      <strong>Архитектура:</strong> NotebookLM читает 17+ источников (Reddit, HN, ProductHunt, YouTube каналы, конкуренты). Claude запрашивает результаты через API и добавляет Telegram/Instagram которые NLM не умеет.
    </div>

    <div class="label">Команды разведки</div>

    <div class="card card-orange" style="margin-bottom:16px;padding:24px">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
        <span style="font-size:28px">🌅</span>
        <div>
          <div style="font-size:16px;font-weight:800">/morning — Полный утренний пайплайн</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:2px">~10 мин (quick: ~5 мин)</div>
        </div>
      </div>
      <div class="grid-3" style="margin-bottom:16px">
        <div style="background:var(--bg-card2);border-radius:8px;padding:12px">
          <div style="font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">ШАГ 1</div>
          <div style="font-size:13px;font-weight:600;margin-bottom:4px">NLM Deep Research</div>
          <div style="font-size:11px;color:var(--text-sec)">3 notebooks: Новости, YouTube, Конкуренты. Reddit 17 сабреддитов + HN + ProductHunt.</div>
        </div>
        <div style="background:var(--bg-card2);border-radius:8px;padding:12px">
          <div style="font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">ШАГ 2</div>
          <div style="font-size:13px;font-weight:600;margin-bottom:4px">Telegram</div>
          <div style="font-size:11px;color:var(--text-sec)">6 каналов: ai_comandos, vibecoding_tg, dmitriymarketing, anjela_p, productradar, zamesin</div>
        </div>
        <div style="background:var(--bg-card2);border-radius:8px;padding:12px">
          <div style="font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">ИТОГ</div>
          <div style="font-size:13px;font-weight:600;margin-bottom:4px">ТОП-ИДЕЯ ДНЯ</div>
          <div style="font-size:11px;color:var(--text-sec)">1 детальная идея для TG+Shorts+Threads + 4 дополнительных + план на 2 дня</div>
        </div>
      </div>
      <div class="cmd-group">
        <span class="cmd-pill" onclick="copyText('/morning', this)">/morning ⎘</span>
        <span class="cmd-pill" onclick="copyText('/morning --mode quick', this)">/morning --mode quick ⎘</span>
        <span class="cmd-pill" onclick="copyText('/morning --no-vault', this)">/morning --no-vault ⎘</span>
      </div>
    </div>

    <div class="grid-3" style="margin-bottom:24px">
      ${[
        {
          cmd: '/trends',
          icon: '📈',
          color: 'blue',
          title: 'Тренды',
          desc: 'AI/маркетинг/стартапы из Reddit, HN, ProductHunt за 24ч. Краткий анализ через NLM.'
        },
        {
          cmd: '/competitors',
          icon: '🔍',
          color: 'purple',
          title: 'Конкуренты',
          desc: 'dmitriymarketing.online, productradar.ru, zamesin.com + TGStat для 6 Telegram каналов.'
        },
        {
          cmd: '/yt-research',
          icon: '▶️',
          color: 'pink',
          title: 'YouTube разведка',
          desc: '13 EN + 6 RU каналов. Новые видео за 7 дней, trending форматы, темы для адаптации.'
        },
        {
          cmd: '/content-ideas',
          icon: '💡',
          color: 'accent',
          title: 'Идеи из разведки',
          desc: 'Генерирует 5+ контент-идей из трендов и конкурентного анализа, привязанных к нише.'
        },
        {
          cmd: '/digest',
          icon: '📰',
          color: 'orange',
          title: 'Дайджест',
          desc: 'Сводный дайджест новостей из всех источников NLM за период.'
        },
        {
          cmd: '/setup',
          icon: '⚙️',
          color: 'green',
          title: 'Настройка',
          desc: 'Первый запуск: создаёт 3 notebook в NLM (Новости, Конкуренты, YouTube), настраивает источники.'
        },
      ].map(c => `
        <div class="card card-${c.color}">
          <span style="font-size:22px;display:block;margin-bottom:10px">${c.icon}</span>
          <div class="card-title">${c.cmd}</div>
          <div style="font-size:11px;font-weight:700;color:var(--${c.color === 'accent' ? 'accent' : c.color});margin:4px 0 8px;text-transform:uppercase;letter-spacing:0.5px">${c.title}</div>
          <div class="card-desc">${c.desc}</div>
          <div class="cmd-group">
            <span class="cmd-pill" onclick="copyText('${c.cmd}', this)">${c.cmd} ⎘</span>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="divider"></div>
    <div class="label">Сначала запусти /setup (один раз)</div>
    <div class="step-list">
      ${[
        { n: '1', t: 'Запусти /setup', d: 'Создаст 3 notebook в NotebookLM: "Разведка: Новости & Тренды", "Разведка: Конкуренты", "Разведка: YouTube"' },
        { n: '2', t: 'Настрой источники', d: 'Добавь свои телеграм-каналы конкурентов, YouTube каналы для отслеживания' },
        { n: '3', t: 'Первый /morning', d: 'После setup запусти /morning — NLM сделает первый Deep Research по всем notebooks' },
        { n: '4', t: 'Ежедневно', d: 'Каждое утро: /morning → /content-ideas → /plan (если нужен план недели)' },
      ].map(s => `
        <div class="step-item">
          <div class="step-num">${s.n}</div>
          <div class="step-content">
            <div class="step-title">${s.t}</div>
            <div class="step-desc">${s.d}</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderClients() {
  return `
    <div class="section-header">
      <h2 class="section-title"><span class="accent">Клиенты</span></h2>
      <p class="section-desc">Онбординг, стратегия, боевые карточки, экспертные совещания. Весь цикл работы с клиентом.</p>
    </div>

    <div class="grid-2" style="margin-bottom:24px">

      <div class="card card-green" style="padding:24px">
        <span style="font-size:28px;display:block;margin-bottom:12px">🧭</span>
        <div style="font-size:16px;font-weight:800;margin-bottom:6px">/setup-client</div>
        <span class="badge badge-green" style="margin-bottom:12px;display:inline-block">fil-ai-client-setup</span>
        <p class="card-desc" style="margin-bottom:16px">Полный онбординг нового клиента в Фабрику Контента. 5 фаз: Pre-check → Интервью (30 вопросов, 5 блоков) → Создание папки → CLAUDE.md → Первый контент-оффер + HANDOFF.md</p>
        <div class="step-list">
          ${[
            { n: '0', t: 'Pre-check', d: 'Проверяет директории, спрашивает имя клиента, генерирует slug' },
            { n: '1', t: 'Интервью', d: '5 блоков по очереди: бизнес, аудитория, контент, голос, цели' },
            { n: '2', t: 'Клиентская папка', d: 'marketing-state/[slug]/ со всеми brand-файлами' },
            { n: '3', t: 'CLAUDE.md', d: 'Персональный конфиг клиента — активирует нужные скиллы' },
            { n: '4', t: 'HANDOFF.md', d: 'Первый контент-оффер, готов к работе' },
          ].map(s => `
            <div class="step-item">
              <div class="step-num">${s.n}</div>
              <div class="step-content">
                <div class="step-title">${s.t}</div>
                <div class="step-desc">${s.d}</div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="cmd-group" style="margin-top:16px">
          <span class="cmd-pill" onclick="copyText('/setup-client', this)">/setup-client ⎘</span>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:14px">

        <div class="card card-blue" style="padding:20px">
          <span style="font-size:20px;display:block;margin-bottom:8px">🗺️</span>
          <div style="font-size:14px;font-weight:800;margin-bottom:4px">/strategy [продукт/ниша]</div>
          <span class="badge badge-blue" style="margin-bottom:8px;display:inline-block">full-stack-marketing</span>
          <p class="card-desc">Полный пайплайн: Исследование (ICP, AJTBD, Beachhead) → Стратегия (GTM, growth loops) → Исполнение (Hormozi-оффер, контент-воронка, battlecard)</p>
          <div class="cmd-group" style="margin-top:10px">
            <span class="cmd-pill" onclick="copyText('/strategy navirost.ru', this)">/strategy navirost.ru ⎘</span>
            <span class="cmd-pill" onclick="copyText('/strategy --fast', this)">/strategy --fast ⎘</span>
            <span class="cmd-pill" onclick="copyText('/strategy --phase research', this)">--phase research ⎘</span>
          </div>
        </div>

        <div class="card card-orange" style="padding:20px">
          <span style="font-size:20px;display:block;margin-bottom:8px">⚔️</span>
          <div style="font-size:14px;font-weight:800;margin-bottom:4px">/battlecard [prod] vs [comp]</div>
          <span class="badge badge-orange" style="margin-bottom:8px;display:inline-block">full-stack-marketing</span>
          <p class="card-desc">Боевая карточка: win/lose conditions, feature table, positioning, objection handling, landmines, customer proof.</p>
          <div class="cmd-group" style="margin-top:10px">
            <span class="cmd-pill" onclick="copyText('/battlecard navirost vs bitrix24', this)">/battlecard navirost vs bitrix24 ⎘</span>
          </div>
        </div>

        <div class="card card-purple" style="padding:20px">
          <span style="font-size:20px;display:block;margin-bottom:8px">🎯</span>
          <div style="font-size:14px;font-weight:800;margin-bottom:4px">/roundtable [вопрос]</div>
          <span class="badge badge-purple" style="margin-bottom:8px;display:inline-block">marketing-otdel</span>
          <p class="card-desc">Совещание 3-4 экспертов (из 12 в отделе) по спорному вопросу. Директор синтезирует решение + следующие шаги.</p>
          <div class="cmd-group" style="margin-top:10px">
            <span class="cmd-pill" onclick="copyText('/roundtable Идти в B2C или B2B', this)">/roundtable Идти в B2C или B2B ⎘</span>
          </div>
        </div>

        <div class="card card-pink" style="padding:20px">
          <span style="font-size:20px;display:block;margin-bottom:8px">🚀</span>
          <div style="font-size:14px;font-weight:800;margin-bottom:4px">/launch [продукт]</div>
          <span class="badge badge-pink" style="margin-bottom:8px;display:inline-block">full-stack-marketing</span>
          <p class="card-desc">GTM-план запуска продукта: target segment, channels, motions, growth loops, launch checklist.</p>
          <div class="cmd-group" style="margin-top:10px">
            <span class="cmd-pill" onclick="copyText('/launch navirost v2.0', this)">/launch navirost v2.0 ⎘</span>
          </div>
        </div>

      </div>
    </div>

    <div class="divider"></div>
    <div class="label">Типичный сценарий: клиент 75-150к/мес</div>
    <div class="flow" style="padding:20px;background:var(--bg-card);border-radius:var(--radius);border:1px solid var(--border)">
      ${[
        '/setup-client',
        '/research [ниша клиента]',
        '/strategy --phase strategy',
        '/battlecard [оффер] vs [конкурент]',
        '/roundtable [спорный вопрос]',
        'Готово к питчу',
      ].map((s, i, arr) => `
        <div class="flow-item" ${i < arr.length - 1 ? `style="cursor:pointer" onclick="copyText('${s}')"` : 'style="color:var(--accent);border-color:rgba(200,255,0,0.3)"'}>${s}</div>
        ${i < arr.length - 1 ? '<span class="flow-arrow">→</span>' : ''}
      `).join('')}
    </div>
  `;
}

function renderDesign() {
  return `
    <div class="section-header">
      <h2 class="section-title">Дизайн <span class="accent">/ds</span></h2>
      <p class="section-desc">Design Studio: 7 специалистов с координатором. Автоматически роутит к нужному агенту.</p>
    </div>

    <div class="card" style="padding:24px;margin-bottom:24px;border-color:rgba(200,255,0,0.2);background:linear-gradient(135deg,#111,#0d0d0d)">
      <div style="font-size:13px;font-weight:700;color:var(--accent);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:8px;font-family:var(--mono)">Главная команда</div>
      <div style="font-size:22px;font-weight:900;font-family:var(--mono);margin-bottom:8px">/ds [описание задачи]</div>
      <p style="font-size:14px;color:var(--text-sec);margin-bottom:16px">Координатор анализирует задачу и передаёт нужному специалисту. Не нужно знать какой агент — просто опиши что хочешь.</p>
      <div class="cmd-group">
        <span class="cmd-pill" onclick="copyText('/ds сделай лендинг для консалтинга Кати', this)">/ds сделай лендинг для консалтинга Кати ⎘</span>
        <span class="cmd-pill" onclick="copyText('/ds нужны UI-компоненты для navirost', this)">/ds нужны UI для navirost ⎘</span>
        <span class="cmd-pill" onclick="copyText('/ds промпты для обложек постов AI+бизнес', this)">/ds промпты для обложек ⎘</span>
      </div>
    </div>

    <div class="label">7 агентов Design Studio</div>
    <div class="grid-auto" style="margin-bottom:24px">
      ${DS_AGENTS.map(a => `
        <div class="agent-card">
          <div class="agent-role">${a.spec}</div>
          <div class="agent-name">${a.icon} ${a.name}</div>
          <div class="agent-desc">${a.desc}</div>
          <div class="agent-keywords">
            ${a.trigger.split(', ').map(k => `<span class="kw">${k}</span>`).join('')}
          </div>
        </div>
      `).join('')}
    </div>

    <div class="divider"></div>
    <div class="label">Стандарты Design Studio (обязательно)</div>
    <div class="grid-2">
      <div class="card card-accent">
        <div class="card-title" style="margin-bottom:10px">Обязательно</div>
        ${[
          'Выбрать BOLD эстетическое направление (не generic AI-slop)',
          'Уникальная типографика: display + refined body font',
          'Анимации: CSS-first, один запоминающийся момент',
          'Dark/light/system theme toggle по умолчанию',
          'Accessibility: WCAG AA, keyboard navigation',
        ].map(s => `<div style="display:flex;gap:8px;margin-bottom:8px"><span style="color:var(--accent)">✓</span><span style="font-size:12px;color:var(--text-sec)">${s}</span></div>`).join('')}
      </div>
      <div class="card" style="border-color:var(--red);border-left-width:3px">
        <div class="card-title" style="margin-bottom:10px;color:var(--red)">Запрещено</div>
        ${[
          'Шрифты: Inter, Roboto, Arial, system-ui (generic)',
          'Purple gradient on white (cliché)',
          'Стандартный hero+cards+footer без характера',
          'Много мелких анимаций вместо одной хорошей',
          'Generic AI-generated slop без идентичности',
        ].map(s => `<div style="display:flex;gap:8px;margin-bottom:8px"><span style="color:var(--red)">✗</span><span style="font-size:12px;color:var(--text-sec)">${s}</span></div>`).join('')}
      </div>
    </div>

    <div style="margin-top:16px">
      <div class="label">Направления дизайна</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${['brutally minimal', 'maximalist', 'retro-futuristic', 'organic', 'luxury', 'brutalist', 'editorial', 'art deco', 'soft pastel', 'industrial'].map(d => `
          <div class="plugin-tag" style="cursor:pointer" onclick="copyText('/ds направление ${d} для [описание]')">${d}</div>
        `).join('')}
      </div>
    </div>

    <div class="divider"></div>
    <div class="label">Полный pipeline для сайта</div>
    <div class="step-list">
      ${[
        { n: '1', t: 'UX Architect', d: 'CSS-архитектура, grid/layout, структура страниц, переменные темы' },
        { n: '2', t: 'UI Designer', d: 'Компоненты, карточки, кнопки, дизайн-система, WCAG AA' },
        { n: '3', t: 'Brand Guardian', d: 'Палитра, типографика, тон голоса согласованы с брендом' },
        { n: '4', t: 'Whimsy Injector', d: 'Staggered reveal анимации, hover-эффекты, один wow-момент' },
      ].map(s => `
        <div class="step-item">
          <div class="step-num">${s.n}</div>
          <div class="step-content">
            <div class="step-title">${s.t}</div>
            <div class="step-desc">${s.d}</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderAgents() {
  return `
    <div class="section-header">
      <h2 class="section-title"><span class="accent">Агент-команды</span></h2>
      <p class="section-desc">agent-teams-pro v1.3.0: Оркестратор + Тиммейты + QA. Параллельная работа, план-апрув, revision loop.</p>
    </div>

    <div class="grid-3" style="margin-bottom:24px">
      <div class="card card-accent">
        <span style="font-size:22px;display:block;margin-bottom:10px">🎯</span>
        <div class="card-title">Оркестратор</div>
        <div class="card-desc">Получает задачу, организует команду, раздаёт задачи, ждёт результатов, собирает финальный ответ. Не пишет контент сам.</div>
      </div>
      <div class="card card-blue">
        <span style="font-size:22px;display:block;margin-bottom:10px">⚙️</span>
        <div class="card-title">Тиммейт</div>
        <div class="card-desc">Получает узкую задачу через spawn-промпт. Пишет результат в файл /tmp/, выводит DONE. Не знает о других тиммейтах.</div>
      </div>
      <div class="card card-orange">
        <span style="font-size:22px;display:block;margin-bottom:10px">🔎</span>
        <div class="card-title">QA-агент</div>
        <div class="card-desc">Берёт результат, оценивает по критериям: PASS / REVISE / REJECT + список замечаний. Не переделывает — только вердикт.</div>
      </div>
    </div>

    <div class="label">Когда нужна команда</div>
    <div class="grid-2" style="margin-bottom:24px">
      <div class="card card-accent">
        <div class="card-title" style="margin-bottom:10px">Нужна команда</div>
        ${[
          'Задача разбивается на 3+ независимые части',
          'Нужна отдельная проверка качества (QA)',
          'Задача слишком большая для одного контекста',
          'Разные части требуют разной экспертизы',
          'Параллельность даёт реальную экономию времени',
        ].map(s => `<div style="display:flex;gap:8px;margin-bottom:6px"><span style="color:var(--accent)">✓</span><span style="font-size:12px;color:var(--text-sec)">${s}</span></div>`).join('')}
      </div>
      <div class="card">
        <div class="card-title" style="margin-bottom:10px">Хватит одного Claude</div>
        ${[
          'Задача линейная и умещается в один контекст',
          'Нет реальной параллельности',
          'Разовая и простая: написать пост, ответить на письмо',
          'Второй агент не может начать, пока первый не закончил',
        ].map(s => `<div style="display:flex;gap:8px;margin-bottom:6px"><span style="color:var(--text-muted)">—</span><span style="font-size:12px;color:var(--text-sec)">${s}</span></div>`).join('')}
      </div>
    </div>

    <div class="label">Команды</div>
    <div class="cmd-group" style="margin-bottom:24px">
      ${[
        { cmd: '/spawn-team 3 sonnet [задача]', desc: 'Создать команду 3 агентов на sonnet' },
        { cmd: '/manage-team', desc: 'Управление существующей командой' },
        { cmd: '/team-patterns', desc: 'Паттерны для командной работы' },
      ].map(c => `
        <div>
          <span class="cmd-pill" onclick="copyText('${c.cmd}', this)" style="margin-bottom:4px">${c.cmd} ⎘</span>
          <div style="font-size:11px;color:var(--text-muted);margin-left:4px">${c.desc}</div>
        </div>
      `).join('')}
    </div>

    <div class="divider"></div>
    <div class="label">Готовые spawn-шаблоны — скопируй и запусти</div>
    <div style="display:flex;flex-direction:column;gap:16px">
      ${SPAWN_TEMPLATES.map((t, i) => `
        <div class="spawn-block">
          <div class="spawn-header">
            <div class="spawn-title">${t.title}</div>
            <button class="spawn-copy" onclick="copyText(document.getElementById('spawn-${i}').textContent, this)">Скопировать промпт</button>
          </div>
          <pre class="spawn-body" id="spawn-${i}">${t.prompt.replace(/\[/g, '<span class="hl3">[').replace(/\]/g, ']</span>').replace(/(\d+\. [A-ZА-Я][^—\n]+)/g, '<span class="hl">$1</span>')}</pre>
        </div>
      `).join('')}
    </div>

    <div class="divider"></div>
    <div class="label">Примеры из задач Кати</div>
    <div class="grid-3">
      ${[
        {
          title: '"Контент-план на месяц"',
          bad: 'Один Claude пишет всё',
          good: '3 тиммейта: тренды + темы + QA',
          cmd: '/spawn-team 3 sonnet контент-план месяц navirost',
        },
        {
          title: '"Анализ конкурентов"',
          bad: 'Claude читает одного за другим',
          good: '3 тиммейта параллельно, один аналитик',
          cmd: '/spawn-team 3 sonnet ресёрч конкурентов navirost',
        },
        {
          title: '"Проверь стратегию клиента"',
          bad: 'Claude оценивает сам свою работу',
          good: 'QA + Devil\'s Advocate + Customer Advocate',
          cmd: '/spawn-team 3 debate проверь стратегию',
        },
      ].map(ex => `
        <div class="card">
          <div class="card-title" style="margin-bottom:10px">${ex.title}</div>
          <div style="font-size:11px;color:var(--red);margin-bottom:4px">✗ ${ex.bad}</div>
          <div style="font-size:11px;color:var(--green);margin-bottom:12px">✓ ${ex.good}</div>
          <span class="cmd-pill" onclick="copyText('${ex.cmd}', this)" style="font-size:11px">${ex.cmd} ⎘</span>
        </div>
      `).join('')}
    </div>
  `;
}

function renderRef() {
  const categories = ['Контент', 'Разведка', 'Стратегия', 'Клиенты', 'Дизайн', 'Агенты', 'Инфраструктура'];

  return `
    <div class="section-header">
      <h2 class="section-title"><span class="accent">Справочник</span></h2>
      <p class="section-desc">Все команды с объяснениями. Кликни — скопируется в буфер.</p>
    </div>

    <div class="search-wrap">
      <span class="search-icon">⌕</span>
      <input type="text" class="search-input" id="ref-search" placeholder="Поиск по командам..."
        oninput="filterCommands(this.value)">
    </div>

    <div class="filter-tabs" id="ref-filters">
      <div class="filter-tab active" data-cat="all" onclick="filterCat('all', this)">Все</div>
      ${categories.map(c => `
        <div class="filter-tab" data-cat="${c}" onclick="filterCat('${c}', this)">${c}</div>
      `).join('')}
    </div>

    <div class="cmd-ref-grid" id="ref-list">
      ${ALL_COMMANDS.map(c => `
        <div class="cmd-ref-item" data-cmd="${c.cmd.toLowerCase()}" data-cat="${c.category}"
          data-desc="${c.desc.toLowerCase()}">
          <div class="cmd-ref-name">${c.cmd.split(' ')[0]}</div>
          <div>
            <div class="cmd-ref-desc">${c.desc}</div>
            <div style="font-size:10px;color:var(--text-muted);margin-top:2px;font-family:var(--mono)">${c.cmd}</div>
          </div>
          <button class="cmd-copy-btn" onclick="copyText('${c.cmd.replace(/'/g, "\\'")}', this)">⎘ копировать</button>
        </div>
      `).join('')}
    </div>
  `;
}

let currentCat = 'all';

function filterCommands(query) {
  const items = document.querySelectorAll('.cmd-ref-item');
  const q = query.toLowerCase();
  items.forEach(item => {
    const matchesSearch = !q || item.dataset.cmd.includes(q) || item.dataset.desc.includes(q);
    const matchesCat = currentCat === 'all' || item.dataset.cat === currentCat;
    item.style.display = matchesSearch && matchesCat ? '' : 'none';
  });
}

function filterCat(cat, el) {
  currentCat = cat;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  if (el) el.classList.add('active');
  const q = document.getElementById('ref-search')?.value || '';
  filterCommands(q);
}

/* ── SECTIONS RENDERER ── */
const RENDERERS = {
  dashboard: renderDashboard,
  stack: renderStack,
  content: renderContent,
  razvedka: renderRazvedka,
  clients: renderClients,
  design: renderDesign,
  agents: renderAgents,
  ref: renderRef,
};

/* ── INIT ── */
function init() {
  // Build nav
  const navEl = document.getElementById('nav');
  NAV.forEach(n => {
    const el = document.createElement('div');
    el.className = 'nav-item';
    el.textContent = n.label;
    el.dataset.sec = n.id;
    el.onclick = () => showSection(n.id);
    navEl.appendChild(el);
  });

  // Build sections
  const main = document.getElementById('main');
  NAV.forEach(n => {
    const sec = document.createElement('div');
    sec.className = 'section';
    sec.id = 'sec-' + n.id;
    sec.innerHTML = RENDERERS[n.id] ? RENDERERS[n.id]() : `<p>Раздел ${n.id}</p>`;
    main.appendChild(sec);
  });

  // Route from hash
  const hash = window.location.hash.replace('#', '');
  showSection(NAV.find(n => n.id === hash) ? hash : 'dashboard');

  // Init DT after dashboard rendered
  if (!hash || hash === 'dashboard') {
    setTimeout(() => renderDT('root'), 50);
  }
}

window.addEventListener('hashchange', () => {
  const hash = window.location.hash.replace('#', '');
  if (NAV.find(n => n.id === hash)) {
    showSection(hash);
    if (hash === 'dashboard') setTimeout(() => renderDT('root'), 50);
  }
});

document.addEventListener('DOMContentLoaded', init);
