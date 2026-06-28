# Polyxos

> An animated, full-stack agency or personal branding website with a 3D logo, starfield background, admin CMS, and Cloudinary-powered media management — deployed on Vercel.

[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev)
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?logo=vercel)](https://polyxos-two.vercel.app)

**Live Demo:** [polyxos-two.vercel.app](https://polyxos-two.vercel.app)

---

## Overview

Polyxos is a visually immersive website featuring a 3D animated logo, animated starfield with nebula dust and shooting stars, and a fully dynamic content management system. Content such as contact details, social media links, and media assets are managed through a protected admin dashboard backed by a PostgreSQL database and Cloudinary image hosting.

---

## Features

- **3D Animated X Logo** — Central animated branding element with orbit effects
- **Starfield Background** — Custom animated star field with nebula dust and shooting stars
- **Admin Dashboard** — Protected CMS panel for managing site content
- **Dynamic Contact & Social Links** — Admin-editable contact details and social media profiles
- **Cloudinary Media Management** — Image upload and hosting via Cloudinary
- **Google Analytics 4** — GA4 integration for visitor analytics
- **Authentication** — Secure admin login with local fallback
- **PostgreSQL Backend** — Express API backed by a PostgreSQL database
- **Vercel Deployment** — Configured for seamless Vercel deployments

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS |
| **Animations** | Framer Motion, custom CSS animations |
| **Icons** | Lucide React |
| **Backend** | Node.js, Express, PostgreSQL (`pg`) |
| **Media** | Cloudinary, Multer, multer-storage-cloudinary |
| **Deployment** | Vercel (`vercel.json`) |
| **Tooling** | concurrently, ESLint |

---

## Project Structure

```
polyxos/
├── src/
│   ├── assets/             # Static assets
│   ├── components/         # UI components (logo, starfield, nav, etc.)
│   ├── context/            # React context (e.g., site settings)
│   └── pages/
│       └── Admin.tsx       # Protected admin dashboard
├── server/
│   ├── index.js            # Express API server
│   └── scripts/
│       └── initDb.js       # Database initialization script
├── public/                 # Public static files
├── .env.example            # Environment variable template
├── vercel.json             # Vercel deployment config
├── vite.config.ts
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- PostgreSQL database
- Cloudinary account (for media uploads)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/toutoumerch-lab/polyxos.git
cd polyxos
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure environment variables**

```bash
cp .env.example .env
# Fill in your DATABASE_URL, Cloudinary credentials, and admin credentials
```

4. **Initialize the database**

```bash
npm run db:init
```

5. **Start the development servers**

```bash
npm run dev:all
```

The frontend will be available at `http://localhost:5173` and the API at `http://localhost:3001`.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vite frontend dev server |
| `npm run dev:server` | Start the Express backend in watch mode |
| `npm run dev:all` | Start both frontend and backend concurrently |
| `npm run build` | Build the frontend for production |
| `npm run db:init` | Initialize the PostgreSQL database schema |
| `npm run start` | Start the Express server |

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `ADMIN_USERNAME` | Admin panel username |
| `ADMIN_PASSWORD` | Admin panel password |
| `VITE_API_URL` | Frontend API base URL |

---

## Deployment

This project is configured for deployment on [Vercel](https://vercel.com). The `vercel.json` file routes API requests to the Express server and static requests to the Vite build output.

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Author

**toutoumerch-lab** — blending motion, design, and technology.
