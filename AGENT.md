# AGENT.md

Instructions for AI coding agents (and new contributors) working on this repository. Read this file fully before changing anything.

## 1. Project in one paragraph
A React 18 + Vite single-page portfolio for **Kabden Islam** (21, Information Systems student at KBTU). Audience: HR specialists and employers. It shows personal info, skills, projects, education, completed subjects and future plans in **English, Russian and Kazakh**, with **light and dark** themes, scroll animations and a mobile sidebar. Styling is SCSS modules. There is no backend.

## 2. Commands
```bash
npm install
npm run dev       # dev server
npm run build     # production build (run before finishing a task)
npm run preview
```
There is no test runner yet. Verify by building and by checking the page in the browser at desktop and mobile widths, in all three languages and both themes.

## 3. Golden rules

1. **Never invent facts about Kabden.** Every sentence about him must come from the verified data in section 4 or from the owner. If information is missing, leave it out or ask. Do not add awards, employers, certificates, links, contact details, dates or technologies.
2. **All visible text goes through `src/i18n/translations.js`** with the same keys in `en`, `ru` and `kk`. Do not hard-code user-facing strings in components. Exceptions: the name "Kabden Islam", technology names, course codes and official course titles.
3. **Keep the name in Latin letters** ("Kabden Islam") in every language.
4. **One folder per feature**: `components/Feature/Feature.jsx` and `components/Feature/Feature.module.scss`. Use `import s from './Feature.module.scss'`. No global class names except `container`, `section` and `title` from `global.scss`.
5. **Use CSS variables for colors** (`--bg`, `--surface`, `--text`, `--muted`, `--accent`, `--line`). Never hard-code a color that would break in dark mode.
6. **Every new layout needs media queries** for mobile. Existing breakpoints: 860px, 760px, 600px.
7. **Respect reduced motion.** `global.scss` already disables animations under `prefers-reduced-motion`; do not bypass it with inline animation styles.
8. **Keep semantic HTML**: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`; one `h1`; `h2` per section.
9. **Storage must be safe**: wrap `localStorage` access in try/catch (see `AppContext.jsx`).
10. **No new dependencies** without a clear reason. The project intentionally has only `react`, `react-dom` and `react-icons` at runtime.

## 4. Verified facts (source of truth)

| Topic | Value |
|---|---|
| Name | Kabden Islam |
| Age | 21 |
| University | KBTU, Bachelor's degree, Information Systems, 2024 to now |
| Previous school | College, Electronics and Communication, 2020 to 2024 (official name not provided) |
| Hobby | Basketball |
| Core skills | JavaScript, TypeScript, React, Angular, Django, C++, Python, Docker, Git, Flutter |
| Projects | Cinema Online (Angular, RxJS, Angular Router, HTTP Interceptors); OOP project (Java) |
| Future plan | Become a software engineer |
| Semester GPAs | 3.25, 3.42, 3.54 (Spring 2025-2026 has no GPA in the data) |
| Grades | In `src/data/profile.js` → `semesters`, copied from the transcript |

**Unverified or placeholder (do not present as fact):**
- Skill percentage levels in `profile.js` are placeholders.
- The extra full-stack skills (Node.js, REST APIs, SQL, CI/CD, Testing, Cloud basics) were suggested, not confirmed by the owner.
- The first transcript semester is assumed to be "Fall 2024-2025".

**Missing (ask before adding):** email, GitHub, LinkedIn, CV, extracurricular activities other than basketball, college name, project links, awards.

## 5. Architecture

```
main.jsx → AppProvider → App → Header + <main>(Hero, About, Skills, Projects, Education, Subjects, Plans) + Footer
```

- `context/AppContext.jsx`: holds `lang`, `theme`, `t` (translations for the current language), `setLang`, `toggleTheme`. Persists `lang` and `theme` to localStorage, and updates `<html lang>`, `data-theme`, `document.title` and the meta description. Read it in components with `useApp()`.
- `data/profile.js`: language-independent data (skills, projects tags, semesters).
- `i18n/translations.js`: all text per language.
- `hooks/useInView.js`: returns `[ref, seen]`; `seen` is true while the element is in view or above the screen, and goes back to false when it returns below the screen (so animations reverse on scroll up).
- `components/Reveal`: wrapper that fades and slides content in on first view. Props: `as`, `delay` (ms), `className`.
- `styles/global.scss`: variables, light and dark tokens, base reset, `.container`, `.section`, `.title`, reduced-motion rule.

## 6. How to do common tasks

**Add a section**
1. Create `components/Name/Name.jsx` and `Name.module.scss`.
2. Use `<section id="name" className="section">`, `<div className="container">` and `<Reveal as="h2" className="title">`.
3. Add it to `App.jsx` inside `<main>`.
4. Add `'name'` to the `ids` array in `Header.jsx`.
5. Add `nav.name` and the section's text to all three languages.

**Add a language**: add a full object to `translations.js` with exactly the same keys as `en`, then add its code to the language button list in `Header.jsx`. Check that the font supports its letters.

**Add a project**: add `{ key, tags }` to `projects` in `profile.js` and `projects.<key>: [title, description]` in every language. Descriptions must be factual and only describe what the owner confirmed.

**Add a skill**: add `[name, level]` to `skills.core` or `skills.extra`, and register an icon and brand color for the same name in `src/data/icons.js` (it must stay readable in light and dark themes). Ask the owner for an honest level.

**Add a semester**: add to `semesters` with `key`, `gpa` (or `null`) and rows `[code, name, score, letter]`, and add the label to `subjects.sem` in every language.

**Change theme colors**: edit the variables in `global.scss` for both `:root` and `[data-theme='dark']`. Check contrast in both.

## 7. Code style
- Functional components and hooks only. Default export per component file.
- 2-space indentation, single quotes in JS, double quotes in JSX attributes.
- Keep components small. Move repeated logic into `hooks/`.
- SCSS: nesting up to 2 or 3 levels, mobile overrides at the bottom of each file with `@media (max-width: ...)`.
- No inline styles except for dynamic values (progress width, animation delay, CSS variables).
- No comments that only restate the code.

## 8. Definition of done
Before you finish a task, confirm:
- [ ] `npm run build` succeeds with no errors.
- [ ] New or changed text exists in `en`, `ru` and `kk`.
- [ ] Looks correct in light and dark themes.
- [ ] Works at 360px, 768px and 1280px widths; no horizontal page scroll.
- [ ] Mobile sidebar still opens and closes; links scroll to the right section.
- [ ] Keyboard focus is visible and icon buttons have `aria-label`.
- [ ] Scroll animations play when scrolling down and reverse when scrolling back up, and are off with reduced motion.
- [ ] No fact about Kabden was added that is not in section 4 or confirmed by the owner.
- [ ] `README.md` is updated if a feature, command or structure changed.

## 9. Do not
- Do not add Chinese or Japanese characters to the interface (the owner asked to remove them). Anime-style details stay small and graphic: sparkles, petals, shine.
- Keep the Abai quote a slim one-line strip, not a large hero-style block.
- Do not change the wording of the Abai quote (`ABAI` in `translations.js`); check any edit against the Kazakh original. Translations must stay faithful.
- Do not add characters, logos, artwork, screenshots or quotes from anime, manga or games (Naruto, One Piece and so on). Anime-style effects must be original.
- Do not claim in text that the owner watches or likes specific series unless the owner confirms it.
- Do not replace, crop in a distorting way, edit or reuse the portrait (`src/assets/kabden.jpg`) anywhere else. It is a personal photo of the owner.
- Do not start canvas or cursor effects when `prefers-reduced-motion` is on, and keep heavy effects out of mobile layouts.
- Do not add analytics, trackers, cookies or forms without the owner's approval.
- Do not publish personal data (phone, address, ID numbers).
- Do not copy text, images or designs from other portfolios or sites.
- Do not remove the reduced-motion rule or the semantic landmarks.
- Do not rename folders or files in a way that breaks the "one folder per feature" convention.
- Do not silently change placeholder skill levels to look more impressive.

## 10. Known gaps that are good next tasks
1. Add contact links and a CV download in the footer (needs owner input).
2. Close the sidebar on Escape and trap focus inside it.
3. Pre-render or SSR for better SEO of the translated title and description.
4. Add tests (Vitest and React Testing Library) and an accessibility check.
5. Verify the Kazakh font coverage and switch fonts if needed.
