# Travel Guide

The project is split into two independent applications:

- `frontend/` — React website built with Vite.
- `backend/` — Laravel API and package data.

## Frontend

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

Provision the private `backend/.env` for your local PostgreSQL server and add
`API_PROXY_TARGET=http://127.0.0.1:8000` for the frontend proxy. Create the
`travel_guide` database, then run:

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
