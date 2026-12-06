# Kabden Islam | Personal Portfolio Website

A single-page, multilingual personal website for **Kabden Islam**, a 21-year-old Information Systems student at KBTU. It helps HR specialists and employers quickly learn about his education, skills, projects, completed subjects, achievements and future plans.

## Table of contents
1. [Project information](#1-project-information)
2. [Tech stack](#2-tech-stack)
3. [Getting started](#3-getting-started)
4. [Features and how they work](#4-features-and-how-they-work)
5. [Project structure](#5-project-structure)
6. [Customizing the content](#6-customizing-the-content)
7. [Responsive design](#7-responsive-design)
8. [SEO and accessibility](#8-seo-and-accessibility)
9. [Content accuracy, privacy and ethics](#9-content-accuracy-privacy-and-ethics)
10. [Known limitations and ideas](#10-known-limitations-and-ideas)
11. [Documentation for AI agents](#11-documentation-for-ai-agents)

---

## 1. Project information

| Item | Details |
|---|---|
| Owner | Kabden Islam, 21 |
| Purpose | Let HR and employers read about the owner in one place |
| Target audience | HR specialists, employers, recruiters |
| User goal | Get information about the person quickly |
| Languages | English, Russian, Kazakh |
| Themes | Light and dark |
| Type | Single-page application (SPA), no backend |

**User story.** As an HR specialist, I want to see education, major, previous school, interests, achievements, completed subjects, extracurricular activities and future plans, so that I can decide whether to contact the candidate.

| HR needs to see | Where it is on the site |
|---|---|
| Education and major | Education section |
| Previous school | Education section (college, 2020 to 2024) |
| Interests and hobbies | About section (basketball) |
| Achievements | About section, "Highlights from my transcript" |
| Completed subjects | Subjects section (all four semesters with scores and grades) |
| Extracurricular activities | Basketball in About. No other activities are listed yet. See [section 9](#9-content-accuracy-privacy-and-ethics) |
| Skills | Skills section |
| Projects | Projects section |
| Future plans | Plans section |

## 2. Tech stack

| Technology | Use |
|---|---|
| React 18 | UI components and state |
| react-icons | Technology logos (Python, React, Flutter and others) |
| Vite 5 | Dev server and build tool |
| SCSS (Sass) with CSS Modules | Component-scoped styles (`*.module.scss`) |
| CSS custom properties | Light and dark theme colors |
| IntersectionObserver API | Scroll-triggered animations |
| requestAnimationFrame | Count-up animation of skill percentages |
| localStorage | Remembers language and theme |
| Google Fonts (Manrope) | Typography |

The only runtime dependencies are `react`, `react-dom` and `react-icons` (icons are imported by name, so unused ones are not bundled).

## 3. Getting started

Requirements: Node.js 18 or newer.

```bash
npm install        # install dependencies
npm run dev        # start the dev server (http://localhost:5173)
npm run build      # create the production build in dist/
npm run preview    # preview the production build locally
```

## 4. Features and how they work

### 4.1 Three languages (English, Russian, Kazakh)
- Buttons **EN / RU / KK** in the header switch the whole site instantly.
- All visible text lives in `src/i18n/translations.js`, one object per language with the same keys.
- The selected language is stored in `localStorage` (key `lang`), so it is remembered on the next visit.
- When the language changes, the page `<html lang>` attribute, the document title and the meta description are updated too.
- The name "Kabden Islam" is kept in Latin letters in every language so that it always matches official documents.

### 4.2 Light and dark themes
- The moon/sun button in the header toggles the theme.
- On the first visit the theme follows the operating system (`prefers-color-scheme`). After that the choice is saved in `localStorage` (key `theme`).
- Colors are CSS variables (`--bg`, `--surface`, `--text`, `--muted`, `--accent`, `--line`) defined in `src/styles/global.scss`. The `[data-theme='dark']` selector overrides them, so components never hard-code colors.
- Background and text colors change with a short transition.

### 4.3 Header, navigation and scroll progress bar
- A fixed header with the logo, the six section links, the language buttons and the theme button. A blurred, semi-transparent background keeps it readable over any section.
- A thin accent-colored **scroll progress bar** at the top of the header grows from left to right as the visitor scrolls down the page.
- Links use anchors (`#about`, `#skills`, ...) and the page uses smooth scrolling with an offset so titles are not hidden under the header.

### 4.4 Mobile sidebar
- At 860px width and below, the horizontal navigation is hidden and a burger button appears.
- The burger opens a **sidebar** (`<aside>`) that slides in from the right, with a dark overlay behind it.
- The sidebar closes when you tap a link, tap the overlay, or press the close button.

### 4.5 Hero section with animations
- **Basketball court drawing:** a court (outline, center circle, two keys, two three-point arcs) is drawn line by line with an SVG stroke animation. It references the owner's hobby and is the main visual of the site.
- **Typing effect:** the role line types and deletes three roles ("an Information Systems student", "an aspiring software engineer", "a web developer"), in the selected language.
- A short introduction and a "See projects" button that scrolls to the Projects section.

### 4.6 About section
- **Personal info:** name, age, hobby, and university and major.
- **Highlights from my transcript:** achievements taken only from real grades: 100/100 in Programming Principles I, 98.85 in Object-Oriented Programming and Design, and semester GPA growing from 3.25 to 3.54.

### 4.7 Skills section (animated table)
- Two groups: **Core stack** (JavaScript, TypeScript, React, Angular, Django, C++, Python, Docker, Git, Flutter) and **Full-stack essentials I am building** (Node.js, REST APIs, SQL, CI/CD, Testing, Cloud basics).
- Each row looks like a table line: skill name, dotted leader, percentage, and below it a progress line.
- When a row scrolls into view, the progress line fills and the percentage counts up from 0 to its value (about 1.1 seconds, with a small stagger).
- **Important:** the percentage values are placeholders. Edit them in `src/data/profile.js`.

### 4.8 Projects section
- A card for each project with a title, a short description and technology tags.
- **Cinema Online:** Angular, RxJS, Angular Router, HTTP Interceptors.
- **OOP project:** Java.
- Cards fade in one after another. Descriptions are intentionally short and factual.

### 4.9 Education section
- A vertical timeline with a dot per entry: KBTU (Bachelor's degree, Information Systems, 2024 to now) and the college (Electronics and Communication, 2020 to 2024).
- Entries appear on scroll, one after another.

### 4.10 Completed subjects section
- One table per semester with **code, subject, score and grade**. Semester GPA is shown in the title where the data is available (3.25, 3.42, 3.54).
- Grade badges are styled by letter: **A** filled, **B** outlined in the accent color, **C** neutral.
- Rows highlight on hover. The table scrolls horizontally if the screen is too narrow, and the code column is hidden on phones to save space.
- Subject names stay in English because they are official course titles.

### 4.11 Future plans section
- A large statement of the goal: to become a software engineer.

### 4.12 Footer
- Copyright line with the current year (calculated automatically) and the owner's name.

### 4.13 Scroll reveal animation
- Section titles and blocks fade in and slide up the first time they enter the viewport. Implemented by the `Reveal` component and the `useInView` hook (IntersectionObserver). The animation is reversible: when you scroll back up and an element leaves the bottom of the screen, it animates back out (and plays again when you return). Elements that have scrolled past the top stay visible. Skill bars shrink and their percentages count back down in the same way.
- Optional `delay` creates a staggered effect.

### 4.14 Reduced motion support
- If the visitor's system asks for reduced motion (`prefers-reduced-motion`), animations and transitions are switched off in `global.scss`.

### 4.15 Portrait, intro and advanced effects
- **Owner portrait** (`src/assets/kabden.jpg`): shown in the hero inside a rotating gradient ring with a pulsing glow. It tilts in 3D following the mouse, and a basketball orbits around it. The image has alt text "Kabden Islam".
- **Intro loader:** a full-screen curtain with the name and a growing line, which lifts away after about 2.4 seconds. Hero animations start after it.
- **Letter-by-letter name reveal:** each letter of the name rises into place from behind a mask.
- **Staggered hero text:** greeting, role, description and button fade up one after another.
- **Particle network:** a canvas of drifting dots joined by lines. Lines also connect to the mouse pointer and pull the dots slightly toward it. It reads the accent color, so it follows the theme.
- **Cursor spotlight:** a soft accent glow follows the mouse with smoothing (desktop only, hidden on touch screens).
- **Skills marquee:** an endless ticker of the core skills at the bottom of the hero. It pauses on hover.
- **Title underlines:** every section title gets an underline that draws itself when it appears.
- **Skill bar shine:** a light sweep moves across the filled progress lines.
- **3D project cards:** cards tilt toward the mouse and a spotlight follows the pointer across them.
- All of these are switched off or hidden for visitors who prefer reduced motion, where applicable (canvas and cursor are not started; CSS animations are disabled globally).

### 4.16 Technology icons and scroll animations
- **Technology icons:** every skill row, every project tag and every item of the hero ticker shows the official logo of the technology (Python, React, Flutter, Angular, Django, Docker, Git, C++, JavaScript, TypeScript, Node.js, Java and more) in its brand color. Icons come from `react-icons` and are mapped by name in `src/data/icons.js`. In the Skills section each icon spins and pops in when its row appears, and grows on hover.
- **Scroll spy:** the navigation link of the section you are reading is highlighted and underlined (header and mobile sidebar).
- **Hero parallax:** as you scroll away from the hero, the text rises and fades, the photo shrinks and rotates slightly, and the court drawing moves at a different speed.
- **Directional reveals:** blocks slide in from the left, from the right or zoom in (`Reveal` prop `from`): personal facts and highlights come from opposite sides, the two skill columns do too, project cards alternate, the future-plans text zooms in. On phones the horizontal slides become simple fade-ups.

### 4.17 Credo (Abai quote) and tiny anime-style details
- **Credo strip** (a slim one-line band before the footer): two lines by Abai Kunanbayuly in the original Kazakh, with his name and a small "My credo" label. In English and Russian the translation appears as a tooltip when you hover over the strip. The strip fades in when it is reached and fades out when you scroll away, with a few tiny sakura petals drifting inside.
- **Tiny anime-style details** (all original, drawn with CSS): twinkling four-point sparkles around the portrait, a small twinkling star on the credo strip, a sparkle trail that follows the mouse pointer (desktop only), a shine that sweeps across the main button on hover, and on click of the portrait a shockwave ring with radiating speed lines and a sparkle.
- No Chinese or Japanese characters are used on the site. No characters, logos, artwork or quotes from Naruto, One Piece or any other series are used; they are protected by copyright.

## 5. Project structure

Every feature has its own folder with a component and its own SCSS module.

```
kabden-portfolio/
├── index.html                 # entry HTML, meta tags, font link
├── package.json               # scripts and dependencies
├── vite.config.js             # Vite + React plugin
├── README.md                  # this file
├── AGENT.md                   # instructions for AI coding agents
└── src/
    ├── main.jsx               # React entry, wraps App in AppProvider
    ├── App.jsx                # page layout: Header, main (sections), Footer
    ├── components/
    │   ├── Header/            # Header.jsx + Header.module.scss
    │   ├── Hero/              # Hero.jsx + Hero.module.scss
    │   ├── About/             # About.jsx + About.module.scss
    │   ├── Skills/            # Skills.jsx + Skills.module.scss
    │   ├── Projects/          # Projects.jsx + Projects.module.scss
    │   ├── Education/         # Education.jsx + Education.module.scss
    │   ├── Subjects/          # Subjects.jsx + Subjects.module.scss
    │   ├── Plans/             # Plans.jsx + Plans.module.scss
    │   ├── Footer/            # Footer.jsx + Footer.module.scss
    │   ├── Reveal/            # Reveal.jsx + Reveal.module.scss (scroll animation wrapper)
    │   ├── Loader/            # intro curtain
    │   ├── Cursor/            # cursor spotlight
    │   ├── Particles/         # canvas particle network in the hero
    │   └── Credo/             # slim Abai quote strip with tiny sakura petals
    ├── assets/
    │   └── kabden.jpg         # owner portrait
    ├── context/
    │   └── AppContext.jsx     # language and theme state, persistence, <html> updates
    ├── data/
    │   ├── profile.js         # skills, projects, semesters and grades
    │   └── icons.js           # technology name -> icon component and brand color
    ├── hooks/
    │   └── useInView.js       # IntersectionObserver hook
    ├── i18n/
    │   └── translations.js    # all text in en, ru, kk
    └── styles/
        └── global.scss        # CSS variables, themes, base styles, reduced motion
```

**Data flow.** `AppProvider` holds `lang`, `theme` and the translation object `t`. Any component calls `useApp()` to read them. Language-independent data (skills, grades, project tags) comes from `data/profile.js`.

## 6. Customizing the content

| I want to... | Edit |
|---|---|
| Change any text | `src/i18n/translations.js` (update all three languages) |
| Change skill names or levels | `src/data/profile.js` → `skills` |
| Add a project | Add an entry to `projects` in `profile.js`, and add `projects.<key>: [title, description]` in every language in `translations.js` |
| Add a semester or subject | `src/data/profile.js` → `semesters`. For a new semester also add its label under `subjects.sem` in every language |
| Add an education entry | `education.items` in every language in `translations.js` |
| Change colors | CSS variables at the top of `src/styles/global.scss` |
| Change the page title or description | `meta` in `translations.js` and `index.html` |
| Add a new section | Create `components/NewSection/` with `.jsx` and `.module.scss`, add it in `App.jsx`, add its id to the `ids` array in `Header.jsx`, and add `nav.<id>` in every language |
| Add a language | Copy the `en` object in `translations.js` under a new key and add the button code to the list in `Header.jsx` |

## 7. Responsive design

Written with SCSS and `@media` queries, mobile friendly down to small phones.

| Breakpoint | What changes |
|---|---|
| `max-width: 860px` | Navigation links hidden, burger button and sidebar enabled, skills columns stack |
| `max-width: 760px` | About section becomes one column |
| `max-width: 600px` | Section spacing reduced, court drawing fainter, code column in subjects table hidden |
| `min-width: 861px` | Sidebar and overlay are never shown |

Other responsive details: fluid font sizes with `clamp()`, a container of `min(1040px, 90%)`, project cards in an auto-fit grid, and a hero that uses `100svh` so mobile browser bars do not cut it.

## 8. SEO and accessibility

**Semantic HTML:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<h1>` once (the name), `<h2>` per section, `<table>` with `<thead>` and `<tbody>` for grades, `<dl>` for personal facts, `<ol>` and `<time>` for the education timeline.

**Meta tags** in `index.html`: title, description, author, Open Graph title and type, viewport. Title, description and `lang` change with the selected language.

**Accessibility:**
- Icon buttons have `aria-label`; language buttons use `aria-pressed`.
- Navigation landmarks have labels ("Main", "Mobile").
- Visible keyboard focus outline.
- Decorative court SVG is `aria-hidden`.
- `prefers-reduced-motion` is respected.

## 9. Content accuracy, privacy and ethics

The site is original work about one person, and every statement should be true.

- **Facts used:** name, age, university and major, years of study, hobby, skills list, projects and their technologies, all grades. They come from information provided by the owner.
- **Achievements** are derived only from the transcript. No awards were invented.
- **Skill percentages are placeholders** and are not measured. Adjust them to honest values.
- **Added skills** (Node.js, REST APIs, SQL, CI/CD, Testing, Cloud basics) were suggested as current full-stack essentials. Keep only the ones the owner can honestly claim.
- **The first semester** in the transcript had no label. It is shown as "Fall 2024-2025" by assumption. Verify it.
- **The college name** was not provided, so the site says only "College" with "Electronics and Communication".
- **Spring 2025-2026** has no GPA in the source data, so none is displayed.
- **Privacy:** the site stores only language and theme in the visitor's browser. There are no cookies, analytics, forms or third-party trackers. The only external request is Google Fonts. No phone number, address or ID number is published. Grades are published by the owner's choice; remove the Subjects section if that changes.
- **Originality:** the design, code and copy were written for this project. Course names and codes are official KBTU titles.

## 10. Known limitations and ideas

- No contact information (email, GitHub, LinkedIn, CV download) is shown yet, because none was provided. Adding it to the footer is the most useful next step for HR.
- No extracurricular activities other than basketball are listed yet.
- The sidebar closes by click or tap, but does not yet close on the Escape key or trap keyboard focus.
- It is a client-side rendered SPA. Title and description update with JavaScript, so search engines that do not run scripts see only the English defaults in `index.html`. For stronger SEO, pre-render with a tool such as `vite-plugin-ssr` or migrate to Next.js.
- Manrope may not contain every Kazakh-specific letter. If some letters render in a fallback font, choose another font with full Kazakh coverage.
- No automated tests yet. Ideas: component tests with Vitest and React Testing Library, and an accessibility check with axe.
- Further ideas: downloadable CV, project links and screenshots, certificates section, blog.

## 11. Documentation for AI agents

See [`AGENT.md`](./AGENT.md) for conventions, rules and checklists for AI coding assistants working on this repository.

## Author

Kabden Islam, Information Systems student at KBTU.
