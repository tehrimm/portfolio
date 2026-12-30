# Tehrim Maqbool — Portfolio

Personal portfolio built with **React**, **Vite**, **Tailwind CSS**, and **lucide-react**, structured for easy maintenance and automated **GitHub Pages** deployment.

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment
├── public/
│   ├── .nojekyll                  # Prevents Jekyll processing on GitHub Pages
│   └── favicon.svg                # Site monogram favicon
├── src/
│   ├── components/
│   │   ├── background/            # GradientWaveBackground, InvertedCursor
│   │   ├── layout/                # Header, Footer, ResumeModal
│   │   ├── projects/              # FlexCarousel, LineSidebar, ProcessStepper, ProjectCard
│   │   └── ui/                    # FoldSend, LanyardBadge, RedStringOfFate, TechText
│   ├── data/
│   │   ├── profile.js             # Profile, nav links, experience, education, skills, honors
│   │   ├── projects.js            # Project case studies, categories & section map
│   │   └── themes.js              # Accent theme palettes
│   ├── hooks/
│   │   └── useHashRoute.js        # Hash router (refresh-safe on GitHub Pages)
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── ProjectsPage.jsx
│   │   ├── ProjectDetailPage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── ExperiencePage.jsx
│   │   └── ContactPage.jsx
│   ├── styles/index.css           # Tailwind directives & custom animations
│   ├── App.jsx                    # Root layout, theme persistence & routing
│   └── main.jsx                   # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
└── vite.config.js
```

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

Run ESLint:

```bash
npm run lint
```

## Customization

- **Personal details, links, email, timeline, skills & certs:** edit `src/data/profile.js`.
- **Projects & case studies:** edit `src/data/projects.js`.
- **Color palettes:** edit `src/data/themes.js`.
- **Real contact form submission:** GitHub Pages only hosts static files (no backend server). To receive form messages directly, connect `src/pages/ContactPage.jsx` to a static-friendly service such as Formspree, EmailJS, or Web3Forms.
- **Resume PDF:** place your PDF inside `public/resume.pdf` and point the download link in `src/components/layout/ResumeModal.jsx` to `./resume.pdf`.

## Deploying to GitHub Pages

1. Initialize Git (if not already initialized) and push to a GitHub repository on the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial structured portfolio"
   git branch -M main
   git remote add origin https://github.com/tehrimm/<your-repo-name>.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` will automatically build `dist/` and publish the site.

> Hash routing (`#/projects`, `#/project/hidden-pantry`, etc.) and relative asset paths (`base: './'`) are pre-configured so the site works out of the box whether hosted at `https://tehrimm.github.io/` or `https://tehrimm.github.io/<repo-name>/`.
