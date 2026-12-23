# Travel Guide

The repository contains two apps that currently run independently:

- The React + Vite website is in the repository root.
- The Laravel application is in `packages-app/`.

## React website

From the repository root:

```sh
npm install
npm run dev
```

Run checks with `npm run lint` and create a production build with `npm run build`.

## Laravel application

From `packages-app/`:

```powershell
composer install
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Configure `.env` for your local PostgreSQL server (`DB_CONNECTION=pgsql`,
host, port, database, username, and password). Create the `travel_guide`
database, then run:

```powershell
php -d extension=php_pdo_pgsql.dll artisan key:generate
php -d extension=php_pdo_pgsql.dll artisan migrate --seed
npm install
npm run dev
```

In a second terminal, run
`php -d extension=php_pdo_pgsql.dll artisan serve --host=127.0.0.1 --port=8000`.
Keep the Laravel and Vite development servers running while working on the
Laravel app. The package API reads from PostgreSQL; `migrate --seed` inserts
the sample package records once.
