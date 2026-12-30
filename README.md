# Tehrim Maqbool — Portfolio Website

Personal portfolio website for **Tehrim Maqbool** — Software Engineer & UI/UX Designer — built with **React 18**, **Vite 6**, **Tailwind CSS 3**, and **lucide-react**.

- **Live Site:** https://tehrimm.github.io/portfolio/
- **Repository:** https://github.com/tehrimm/portfolio
- **Deployment Branch:** `portfolio`

---

## Features

- **4 Switchable Accent Themes** — Violet/Purple, Ocean/Mint, Cherry/Red, and Golden/Warm, saved automatically in `localStorage`.
- **Animated Mesh Background & Custom Inverted Cursor** — subtle CSS wave/mesh backdrop with a `mix-blend-difference` cursor on desktop.
- **Interactive 3D Lanyard ID Card** — swinging pendulum animation with mouse-tilt parallax.
- **Project Showcase & Full Case Studies** — infinite marquee `FlexCarousel`, category filter & search, and detailed case-study views featuring a cursor-proximity `LineSidebar` and interactive `ProcessStepper`.
- **Hash-Based Client Routing** — `#/`, `#/projects`, `#/project/<id>`, `#/about`, `#/experience`, and `#/contact` work cleanly on GitHub Pages without 404 errors on refresh.
- **Resume Preview Modal** — quick CV overview with a PDF request/download action.
- **Signature Contact Experience** — animated Red String of Fate backdrop, one-click copy email, and interactive `FoldSend` CTA.
- **Automated GitHub Pages CI/CD** — pushing to the `portfolio` branch automatically builds and deploys `dist/` via GitHub Actions.

---

## Project Structure

```text
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions workflow: build & deploy to Pages
├── public/
│   ├── .nojekyll                   # Disables Jekyll so assets serve untouched on Pages
│   └── favicon.svg                 # TM. monogram browser tab icon
├── src/
│   ├── components/
│   │   ├── background/
│   │   │   ├── GradientWaveBackground.jsx  # Animated gradient mesh background
│   │   │   └── InvertedCursor.jsx          # Desktop mix-blend-difference cursor
│   │   ├── layout/
│   │   │   ├── Header.jsx          # Sticky nav, theme palette switcher & mobile menu
│   │   │   ├── Footer.jsx          # Marquee footer, social links & back-to-top
│   │   │   └── ResumeModal.jsx     # Interactive CV preview dialog
│   │   ├── projects/
│   │   │   ├── FlexCarousel.jsx    # Auto-scrolling featured projects marquee
│   │   │   ├── LineSidebar.jsx     # Proximity-highlighted case study TOC
│   │   │   ├── ProcessStepper.jsx  # Interactive 4-stage workflow stepper
│   │   │   └── ProjectCard.jsx     # Reusable project grid card
│   │   └── ui/
│   │       ├── FoldSend.jsx        # Animated fold/dispatch CTA button
│   │       ├── LanyardBadge.jsx    # Interactive 3D tilting ID badge
│   │       ├── RedStringOfFate.jsx # Animated crimson SVG thread
│   │       └── TechText.jsx        # Scrolling tech stack typography strip
│   ├── data/
│   │   ├── profile.js              # Single source of truth: bio, links, timeline, skills
│   │   ├── projects.js             # Projects, categories & case study sections
│   │   └── themes.js               # Accent color theme palettes
│   ├── hooks/
│   │   └── useHashRoute.js         # Refresh-safe hash router for GitHub Pages
│   ├── pages/
│   │   ├── HomePage.jsx            # Hero, carousel, discipline grid, skills & CTA
│   │   ├── ProjectsPage.jsx        # Searchable/filterable project archive
│   │   ├── ProjectDetailPage.jsx   # Full project case study view
│   │   ├── AboutPage.jsx           # Story, skills matrix & certifications
│   │   ├── ExperiencePage.jsx      # Experience, education & achievements timelines
│   │   └── ContactPage.jsx         # Contact details & message form
│   ├── styles/
│   │   └── index.css               # Tailwind layers, font classes & CSS keyframes
│   ├── App.jsx                     # Root shell: theme state, router & modal
│   └── main.jsx                    # React DOM entry point
├── .gitignore
├── eslint.config.js                # ESLint 9 flat config
├── index.html                      # HTML shell, meta tags & Google Fonts
├── package.json                    # Scripts & dependencies
├── package-lock.json               # Locked dependency tree (used by `npm ci`)
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js                  # Relative `base: './'` for GitHub Pages
└── README.md
```

---

## Prerequisites

Make sure you have the following installed:

- **Node.js** `18.x` or `20.x` (check with `node -v`)
- **npm** `9+` (check with `npm -v`)
- **Git** (check with `git --version`)

---

## Step-by-Step Local Setup

### 1. Clone the repository

```bash
git clone -b portfolio https://github.com/tehrimm/portfolio.git
cd portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the local development server

```bash
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173`). Changes to files in `src/` hot-reload automatically.

### 4. Verify code quality & production build

Run ESLint:

```bash
npm run lint
```

Build the production bundle into `dist/`:

```bash
npm run build
```

Preview the exact production build locally before pushing:

```bash
npm run preview
```

---

## Available npm Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Vite dev server with hot module replacement (HMR). |
| `npm run build` | Bundles the app for production into `dist/`. |
| `npm run preview` | Serves the `dist/` build locally for final verification. |
| `npm run lint` | Runs ESLint across all project source files. |

---

## Step-by-Step Customization Guide

### 1. Update Personal Info, Links, Skills & Experience
Open `src/data/profile.js`:
- **`PROFILE`** — update `name`, `email` (replace `tehrim.maqbool@example.com` with your real email), `github`, `linkedin`, `university`, `location`, `batch`, `idCode`, and `degree`.
- **`EXPERIENCE`** — add or edit internship/competition entries.
- **`EDUCATION`** — edit degree/college entries.
- **`ACHIEVEMENTS`** & **`CERTIFICATIONS`** — update awards and certificates.
- **`SKILLS`** & **`TECH_MARQUEE`** — update skill groups and footer scrolling tech names.

### 2. Add or Edit Projects & Case Studies
Open `src/data/projects.js`:
- Import any needed icon from `lucide-react` at the top of the file.
- Add a new object to `PROJECTS` matching the existing structure (`id`, `title`, `category`, `year`, `featured`, `badge`, `tagline`, `heroGradient`, `icon`, `intro`, `overview`, `problem`, `objectives`, `role`, `stack`, `features`, `gallery`, `process`, `challenges`, `lessons`, `resources`).
- Set `featured: true` to include the project in the homepage `FlexCarousel`.
- Update `PROJECT_CATEGORIES` if you introduce a new discipline filter.

### 3. Add or Tweak Color Themes
Open `src/data/themes.js` and edit any palette inside `THEMES` (`primary`, `secondary`, `accent`, `glow`, `wave1`, `wave2`, `wave3`, `swatch`).

### 4. Add a Downloadable Resume PDF
1. Place your PDF file at `public/resume.pdf`.
2. In `src/components/layout/ResumeModal.jsx`, update the button link to:
   ```jsx
   <a href="./resume.pdf" download="Tehrim-Maqbool-Resume.pdf">
   ```

### 5. Connect the Contact Form to a Real Email Service
Because **GitHub Pages only hosts static files** (no Node.js/Express backend), the form in `src/pages/ContactPage.jsx` currently displays a confirmation message client-side. To receive real submissions:
- Use a static form backend such as **Formspree**, **Web3Forms**, or **EmailJS**.
- Replace the `handleSendNote` handler in `src/pages/ContactPage.jsx` with a `fetch(...)` POST request to your endpoint (never commit private API secrets to a public repository).

### 6. Update SEO Tags & Favicon
- Edit `<title>`, `<meta name="description">`, and Open Graph tags in `index.html`.
- Replace `public/favicon.svg` to customize the browser tab icon.

### 7. Optional: Remove the Legacy Single-File JSX
If `Tehrim Maqbool Portfolio.jsx` is still present in the repo root as a backup, you can delete it anytime once you're happy with the modular version.

---

## Making Changes & Redeploying

Every time you edit the site, follow this loop:

```bash
# 1. Verify lint and production build locally
npm run lint
npm run build

# 2. Check modified files
git status

# 3. Stage, commit, and push to the portfolio branch
git add .
git commit -m "feat: describe your update"
git push origin portfolio
```

GitHub Actions will automatically detect the push, rebuild `dist/`, and update https://tehrimm.github.io/portfolio/.

---

## GitHub Pages Deployment Setup (Reference)

This repository is already configured for automated deployment via **GitHub Actions**:

1. **Workflow file:** `.github/workflows/deploy.yml`
   - Triggers on every push to `portfolio` and on manual `workflow_dispatch`.
   - Runs `npm ci` → `npm run build` → uploads `dist/` → deploys to GitHub Pages.
2. **Repository settings:**
   - Go to **Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.
   - Confirm **Settings → Environments → github-pages** allows the `portfolio` branch.
3. **Repository visibility:**
   - Free GitHub Pages hosting requires the repository to be **Public**.

### Using the Shorter Root URL (`https://tehrimm.github.io/`)
If you prefer `https://tehrimm.github.io/` instead of `https://tehrimm.github.io/portfolio/`:
1. Rename the repository on GitHub to **`tehrimm.github.io`** (under **Settings → General → Repository name**).
2. Update your local remote:
   ```bash
   git remote set-url origin https://github.com/tehrimm/tehrimm.github.io.git
   ```
3. Because `vite.config.js` uses `base: './'` and `useHashRoute.js` uses hash URLs, **no code changes are required**.

### Manual / Fallback Deployment (No GitHub Actions)
If GitHub Actions runners are delayed or unavailable, you can publish the pre-built `dist/` folder directly to a `gh-pages` branch:

```bash
npm run build
npx gh-pages -d dist
```

Then in **Settings → Pages → Source**, temporarily switch to **Deploy from a branch** → select `gh-pages` / `/ (root)`.

---

## Troubleshooting

- **Workflow stuck on `Queued`:** GitHub-hosted `ubuntu-latest` runners occasionally experience queue delays. Check **Actions** for status, or cancel and re-run manually via **Actions → Deploy to GitHub Pages → Run workflow**.
- **`npm ci` fails in GitHub Actions:** Make sure `package-lock.json` is committed and matches `package.json` (run `npm install` locally and commit both files).
- **Blank page on GitHub Pages:** Confirm `vite.config.js` still has `base: './'` and `public/.nojekyll` is present in `dist/`.
- **404 when refreshing a subpage:** Confirm navigation uses `useHashRoute` (`#/projects`, `#/about`, etc.) rather than `window.history.pushState`.
- **Icons missing after upgrading `lucide-react`:** Brand icons (`Github`, `Linkedin`) are removed in `lucide-react` v1+; keep `lucide-react` pinned to `^0.475.0` or swap in custom SVGs.

---

## License

Personal portfolio source code for **Tehrim Maqbool**. Feel free to reference the structure, and please replace all personal branding, bio details, and project case studies if adapting it for your own use.
