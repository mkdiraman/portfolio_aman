# Amandeep Singh — Portfolio

A macOS desktop simulation built as an interactive portfolio site. Windows open, drag, and stack; a dock launches apps; a grid background tracks the cursor. Built with React 19, GSAP, Zustand, and Tailwind CSS v4.

---

## Tech Stack

| Layer      | Choice                                    |
| ---------- | ----------------------------------------- |
| Framework  | React 19 (Vite)                           |
| Animation  | GSAP 3 + `@gsap/react` (`useGSAP` hook)  |
| State      | Zustand + Immer middleware                |
| Styling    | Tailwind CSS v4 (`@tailwindcss/vite`)     |
| PDF viewer | `react-pdf`                               |

---

## Project Structure

```
src/
├── components/       # Shared UI (Navbar, Dock, ThemeToggle, Welcome, …)
├── constants/        # Single source of truth for all portfolio data
├── hoc/              # WindowWrapper HOC (GSAP open/close + Draggable)
├── store/            # Zustand stores (window state, Finder location)
├── windows/          # Floating window components (Finder, Terminal, …)
└── index.css         # Global styles + CSS design tokens
public/
├── gallery/          # Photography for the Gallery window
├── icons/            # App/sidebar icons (SVG)
├── contact_icons/    # Contact card icons
└── images/           # Project screenshots, dock icons, file-type icons
```

---

## Architecture

### Window system

Every floating window is a React component wrapped with the `WindowWrapper` HOC (`src/hoc/WindowWrapper.jsx`). The HOC handles:

- Reading `isOpen` / `zIndex` from `useWindowStore`
- GSAP open animation (`scale + opacity + y` tween)
- `gsap/Draggable` for drag-to-move
- `focusWindow` on pointer-down to bring the window to front

To add a new window:
1. Create the component in `src/windows/`
2. Wrap it with `WindowWrapper(Component, "windowKey")`
3. Export it from `src/windows/index.js`
4. Add the key to `WINDOW_CONFIG` in `src/constants/index.js`
5. Render it in `App.jsx`

### State management

Two Zustand + Immer stores:

- **`src/store/window.js`** — tracks `isOpen`, `zIndex`, and optional `data` per window key
- **`src/store/location.js`** — tracks the active Finder sidebar location

### Content / data

`src/constants/index.js` is the single source of truth:

- `locations` — tree-structured Finder data (`work`, `about`, `resume`)
- `WINDOW_CONFIG` — initial state for all window keys
- `dockApps` — dock icon definitions
- `techStack` — skills grid data (consumed by the Terminal window)
- `contacts` — contact card data
- `GALLERY_CONFIG` — gallery categories and images

### Theming

Dark/light mode is toggled by `ThemeToggle`, which sets the `dark` class on `<html>` and persists the choice to `localStorage`. CSS design tokens (`--tk-*`) in `src/index.css` switch under `html.dark`. Components that need reactive theme state use a `MutationObserver` watching the `class` attribute on `document.documentElement`.

---

## Development

```bash
npm install
npm run dev       # Vite dev server with HMR
npm run build     # Production build
npm run preview   # Preview the production build locally
npm run lint      # ESLint
```

### Path aliases

| Alias         | Resolves to       |
| ------------- | ----------------- |
| `#components` | `src/components/` |
| `#constants`  | `src/constants/`  |
| `#store`      | `src/store/`      |
| `#hoc`        | `src/hoc/`        |
| `#windows`    | `src/windows/`    |

---

## Windows

| Window     | Key         | Description                                         |
| ---------- | ----------- | --------------------------------------------------- |
| Finder     | `finder`    | macOS Finder clone — browse projects, about, resume |
| Terminal   | `terminal`  | Animated terminal displaying the tech stack         |
| Resume     | `resume`    | In-browser PDF viewer with download                 |
| Gallery    | `gallery`   | Personal photo gallery with category tabs           |
| Contact    | `contact`   | Contact card grid with clipboard copy for email     |
| FileViewer | `fileviewer`| Image/text file preview spawned by Finder           |

---

## License

MIT
