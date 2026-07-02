# Горячая путёвочка — сайт туристического агентства

Сайт туристического агентства «Горячая путёвочка» (Великий Новгород).
Продакшн: [gorittur.ru](https://gorittur.ru)

---

## Стек

| Технология                   | Версия | Назначение                               |
| ---------------------------- | ------ | ---------------------------------------- |
| [Astro](https://astro.build) | 6.x    | Фреймворк (SSG)                          |
| TypeScript                   | 6.x    | Типизация                                |
| Vanilla JS                   | —      | Интерактивность (слайдер, модалки, меню) |
| CSS (custom)                 | —      | Стилизация без UI-библиотек              |
| PostCSS + postcss-preset-env | 11.x   | Кроссбраузерная совместимость            |
| Astro Content Collections    | —      | Блог (markdown-файлы)                    |

---

## Структура проекта

```
├── public/
│   ├── fonts/              # Шрифты Akrobat и Onest (woff2)
│   ├── images/             # Статичные изображения
│   ├── icons/              # SVG-иконки
│   └── videos/             # Видеоотзывы и видео-обращение
├── src/
│   ├── assets/             # Изображения, обрабатываемые Astro (WebP, оптимизация)
│   ├── components/         # Astro-компоненты
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── Directions.astro
│   │   ├── About.astro
│   │   ├── HowWeWork.astro
│   │   ├── Reviews.astro
│   │   ├── BlogPreview.astro
│   │   ├── Footer.astro
│   │   ├── NavLinks.astro
│   │   ├── ScrollToTop.astro
│   │   └── EmergencyContact.astro
│   ├── content/
│   │   └── blog/           # Статьи блога (.md файлы)
│   ├── layouts/
│   │   └── Layout.astro    # Базовый layout (head, meta, OG-теги)
│   ├── pages/
│   │   ├── index.astro     # Главная страница
│   │   ├── privacy.astro   # Политика конфиденциальности
│   │   ├── 404.astro       # Страница ошибки
│   │   └── blog/
│   │       ├── index.astro      # Список статей
│   │       └── [slug].astro     # Страница статьи
│   ├── styles/
│   │   └── global.css      # Глобальные стили, шрифты, CSS-переменные
│   └── content.config.ts   # Схема коллекции блога (Zod)
├── astro.config.mjs
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

---

## Установка и запуск

```bash
# Клонировать репозиторий
git clone https://github.com/ivan-niceman/gorittur.git
cd gorittur

# Установить зависимости
npm install

# Запустить dev-сервер (http://localhost:4321)
npm run dev

# Собрать продакшн-билд
npm run build

# Предпросмотр билда
npm run preview
```

**Требования:** Node.js >= 22.12.0

---

## Страницы

| URL            | Описание                                                       |
| -------------- | -------------------------------------------------------------- |
| `/`            | Главная — Hero, направления, о нас, как работаем, отзывы, блог |
| `/blog`        | Список статей блога                                            |
| `/blog/[slug]` | Страница отдельной статьи                                      |
| `/privacy`     | Политика конфиденциальности                                    |
| `/404`         | Страница не найдена                                            |

---

## Блог

Статьи хранятся как Markdown-файлы в `src/content/blog/`. Каждая статья — отдельный `.md` файл.

### Структура файла статьи

```markdown
---
title: 'Название статьи'
description: 'Краткое описание для SEO (120–160 символов)'
image: '/images/blog/имя-фото.jpg'
order: 1
---

Текст статьи в формате Markdown.

## Подзаголовок

Продолжение текста...
```

### Поля frontmatter

| Поле          | Тип    | Описание                           |
| ------------- | ------ | ---------------------------------- |
| `title`       | string | Заголовок статьи                   |
| `description` | string | SEO-описание                       |
| `image`       | string | Путь к обложке статьи              |
| `order`       | number | Порядок сортировки (больше = выше) |

### Добавление новой статьи

1. Создай файл `src/content/blog/название-статьи.md`
2. Заполни frontmatter (title, description, image, order)
3. Положи обложку в `public/images/blog/`
4. Статья автоматически появится на `/blog` и получит страницу `/blog/название-статьи`

---

## Компоненты

### `NavLinks.astro`

Список навигационных ссылок. Используется в Header и Footer.  
Принимает проп `variant: 'header' | 'drawer' | 'footer'` — меняет стиль отображения.

### `Reviews.astro`

Бесконечный слайдер видеоотзывов с модалкой для воспроизведения.  
Отзывы хранятся как массив объектов прямо в компоненте.

### `BlogPreview.astro`

Превью последних статей блога на главной странице.  
Принимает проп `limit` (по умолчанию 4) — количество отображаемых карточек.

### `EmergencyContact.astro`

Виджет с экстренным номером телефона — появляется через 2 секунды после загрузки страницы, фиксирован в правом нижнем углу.

---

## SEO

- Open Graph теги (`og:title`, `og:description`, `og:type`, `og:locale`)
- `<meta name="robots" content="index, follow">`
- Canonical URL через `Astro.site`
- Schema.org разметка (`TravelAgency`)
- Preload критичных шрифтов и hero-изображения

---

## Производительность

- Шрифты в формате `woff2` с `font-display: swap`
- `loading="lazy"` на всех изображениях ниже fold
- `fetchpriority="high"` на hero-изображении
- TourVisor виджет загружается через `IntersectionObserver` — только при скролле до секции
- Слайдер отзывов инициализируется через `requestIdleCallback`
- PostCSS + autoprefixer через `postcss-preset-env`

---

## Лицензия

Частный проект. Все права защищены.
