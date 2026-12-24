# Travel Guide

The project is split into two independent applications:

- `frontend/` — React website built with Vite.
- `backend/` — Laravel API and package data.

## Frontend

The frontend is a React single-page application. `frontend/index.html` is the
only HTML entry document; page views are React components in `frontend/src/pages/`.
Shared navigation and footer styles live in `styles/layout.css`, section styles
live in `styles/sections.css`, and page-specific service styles live in
`styles/pages/services.css`.

The React source is organised by responsibility:

```text
frontend/src/
├── main.jsx
├── App.jsx
├── data/
│   └── services.js
├── styles/
│   ├── tokens.css
│   ├── base.css
│   ├── layout.css
│   ├── sections.css
│   └── pages/
│       └── services.css
├── components/
│   ├── layout/
│   ├── sections/
│   └── ui/
└── pages/
    ├── HomePage.jsx
    ├── ServicesPage.jsx
    └── ServiceDetailPage.jsx
```

Before starting Vite, provision `backend/.env` and set
`API_PROXY_TARGET=http://127.0.0.1:8000`; the Vite proxy reads its target from
that file.

From the project root:

```powershell
cd frontend
npm install
npm run dev
```

Vite prints the local website URL. Its development server proxies `/api`
requests to Laravel. Images are served directly from the frontend's `public/`
directory.

Run `npm run lint` and `npm run build` from `frontend/` to check and build the
website.

## Backend

From the project root:

```powershell
cd backend
composer install
```

Use `backend/.env.example` as a template for your private `backend/.env`. Set
the PostgreSQL database, username, and password in `.env` (not in the example
file), and create the `travel_guide` database. The example also configures the
frontend's `API_PROXY_TARGET`. Then run:

```powershell
php -d extension=php_pdo_pgsql.dll artisan key:generate
php -d extension=php_pdo_pgsql.dll artisan migrate --seed
php artisan serve --host=127.0.0.1 --port=8000
```

The migrations and seed command creates the package table and inserts sample
packages. Keep the backend server running while using the frontend.

Keep package images in `frontend/public/`; for example, `/images/vip.jpg` maps
to `frontend/public/images/vip.jpg`. The API checks this folder and returns the
configured `PACKAGE_IMAGE_FALLBACK` for missing files (by default, the existing
`/umrah-package.jpg`). If the backend is deployed separately, configure
`PACKAGE_IMAGE_DIRECTORY` to the mounted frontend public-assets directory.

For production, serve frontend assets and the Laravel API under the same origin
and configure the web server to route `/api` requests to Laravel. The Vite
proxy is only for local development.

## Package admin

From `backend/`:

```powershell
php -d extension=php_pdo_pgsql.dll artisan migrate
php artisan storage:link
php -d extension=php_pdo_pgsql.dll artisan admin:create you@your-domain.com
```

Sign in at `http://127.0.0.1:8000/admin`. Only published packages appear on the
website. `upload_max_filesize` / `post_max_size` in `php.ini` must be at least
5M / 6M. In production, route `/storage` to Laravel as well as `/api`.

Tests need a separate PostgreSQL database named `travel_guide_test`, which they
wipe.
