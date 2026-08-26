# Raunak Singh — Portfolio

A production-quality full-stack developer portfolio built with React (Vite), Tailwind CSS,
Framer Motion, and an Express + MongoDB backend for the contact form.

> ⚠️ **Before you run this**: this project was generated in an environment with no
> internet access, so `npm install` was never actually executed or tested here. The
> code is complete and standard, but the very first thing you should do locally is
> `npm install` in both folders and fix any version-specific issues that come up —
> see **Known limitations** at the bottom.

---

## 1. Project structure

```
raunak-portfolio/
├── frontend/                  # React + Vite app
│   ├── public/
│   │   └── resume/
│   │       └── Raunak-Singh-Resume.pdf
│   ├── src/
│   │   ├── components/        # Navbar, Hero, About, Skills, Projects, Contact, etc.
│   │   ├── pages/              # Home.jsx, ProjectDetail.jsx, NotFound.jsx
│   │   ├── data/                # projects.js, skills.js, experience.js, education.js...
│   │   ├── config/              # theme.js, siteConfig.js, featureFlags.js
│   │   ├── hooks/                # useTheme, useActiveSection, useReducedMotion
│   │   ├── App.jsx / main.jsx / index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── server/                     # Express + MongoDB API
    ├── config/db.js
    ├── controllers/contactController.js
    ├── middleware/ (rateLimiter, errorHandler)
    ├── models/Contact.js
    ├── routes/contactRoutes.js
    ├── utils/validate.js
    ├── server.js
    └── package.json
```

## 2. Technologies used

React.js, Vite, Tailwind CSS, Framer Motion, React Router, Lucide React,
Node.js, Express.js, MongoDB, Mongoose, Helmet, express-rate-limit, express-validator.

## 3. How to run the frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Opens at `http://localhost:5173`. Vite proxies `/api` requests to `http://localhost:5001`
(the backend) during development — see `vite.config.js`.

Production build:

```bash
npm run build
npm run preview
```

## 4. How to run the backend

```bash
cd server
npm install
cp .env.example .env
# edit .env and set MONGODB_URI to your MongoDB connection string
npm run dev
```

Runs at `http://localhost:5001`. Health check: `GET http://localhost:5001/api/health`.

## 5. `.env` configuration

**`frontend/.env`**
```
VITE_API_BASE_URL=/api
```

**`server/.env`**
```
MONGODB_URI=mongodb://localhost:27017/raunak-portfolio
PORT=5001
CLIENT_ORIGIN=http://localhost:5173
NODE_ENV=development
```

Never commit real `.env` files — both are already git-ignored.

## 6. MongoDB setup

- **Local**: install MongoDB Community Server, run `mongod`, and use
  `mongodb://localhost:27017/raunak-portfolio` as `MONGODB_URI`.
- **Cloud (recommended for deployment)**: create a free cluster on
  [MongoDB Atlas](https://www.mongodb.com/atlas), create a database user, allow your
  deployment's IP (or `0.0.0.0/0` for simplicity while testing), and copy the
  connection string into `MONGODB_URI`.

Contact form submissions are stored in the `contacts` collection with fields:
`name`, `email`, `message`, `status`, `createdAt`.

## 7. Where to put the resume PDF

Already placed at `frontend/public/resume/Raunak-Singh-Resume.pdf`, reconstructed from
the two pages of the resume you provided. **Replace this file with your original,
un-modified resume PDF** before deploying, so formatting/fonts/links are pixel-perfect
(the reconstructed version is image-based and matches visually but isn't the original
file). The site references it as `/resume/Raunak-Singh-Resume.pdf` from
`src/config/siteConfig.js` — nothing else needs to change if you keep the same filename.

## 8. Where to add your GitHub URLs

- **Profile link** (navbar, footer, hero, GitHub section): `frontend/src/config/siteConfig.js`
  → `social.github`.
- **Per-project repo links**: `frontend/src/data/projects.js` → each project's `github` field.
  Every occurrence is currently `"ADD_GITHUB_REPO_URL"`. Buttons linking to placeholder
  URLs are automatically hidden/labeled until you fill these in.

## 9. Where to add your LinkedIn URL

`frontend/src/config/siteConfig.js` → `social.linkedin`.

## 10. Where to add live project URLs

`frontend/src/data/projects.js` → each project's `liveDemo` field (currently
`"ADD_LIVE_DEMO_URL"`). The "Live Demo" button only renders once a real URL is set.

## 11. How to deploy the frontend

Any static host works (Vercel, Netlify, Render Static Site, GitHub Pages):

```bash
cd frontend
npm run build     # outputs to frontend/dist
```
Deploy the `dist/` folder. Set `VITE_API_BASE_URL` to your deployed backend's full URL
(e.g. `https://your-api.onrender.com/api`) as an environment variable at build time.

## 12. How to deploy the backend

Render, Railway, Fly.io, or any Node host:

1. Push the `server/` folder (or the whole repo, deploying only that subdirectory).
2. Set environment variables: `MONGODB_URI`, `PORT` (most hosts set this for you),
   `CLIENT_ORIGIN` (your deployed frontend URL), `NODE_ENV=production`.
3. Start command: `npm start`.

## 13. Remaining placeholders to fill in

| Location | Field | Current value |
|---|---|---|
| `frontend/src/config/siteConfig.js` | `social.github` | `ADD_GITHUB_PROFILE_URL` |
| `frontend/src/config/siteConfig.js` | `social.linkedin` | `ADD_LINKEDIN_PROFILE_URL` |
| `frontend/src/config/siteConfig.js` | `social.leetcode` | `ADD_LEETCODE_PROFILE_URL` |
| `frontend/src/data/projects.js` (×3) | `github` | `ADD_GITHUB_REPO_URL` |
| `frontend/src/data/projects.js` (×3) | `liveDemo` | `ADD_LIVE_DEMO_URL` |
| `frontend/public/robots.txt`, `sitemap.xml` | domain | `REPLACE_WITH_YOUR_DOMAIN` |
| `frontend/public/resume/...pdf` | file | Reconstructed — swap for your original PDF |
| `frontend/public/og-image.png` | file | Not created — add a 1200×630 social preview image, or remove the `og:image` tag in `index.html` |

## Known limitations (read before running)

This code was written in a sandboxed environment **without package-registry access**,
so it has not been installed, compiled, or run. It follows current, standard APIs for
every library used (React 18, Vite 5, Tailwind 3, Express 4, Mongoose 8, React Router 6,
Framer Motion 11), but you should:

1. Run `npm install` in both `frontend/` and `server/` and read any errors closely.
2. Run `npm run dev` in both folders and click through every section/page.
3. Check the browser console for warnings, especially around Framer Motion and
   React Router usage.
4. Run `npm run build` for the frontend and confirm it compiles cleanly.

Treat this as a complete, ready-to-run first draft rather than a tested, deployed build.
