# CoffeeLog

CoffeeLog is an MVP web platform for the specialty coffee community. The app combines a coffee catalog from independent producers and roasters, producer profiles, brew logs, and a beginner guide.

## Stack

- Backend: Ruby 3.1.3, Rails 7 API-only, PostgreSQL, JWT, and Rack CORS.
- Frontend: Next.js 15, React 19, TypeScript, Tailwind CSS, React Hook Form, and Zod.

## Structure

```text
backend/   REST API under /api/v1
frontend/  Next.js web application
```

## Requirements

- Ruby 3.1.3
- Bundler
- Local PostgreSQL
- Node.js 20+
- npm

## Getting Started

Install and run the API:

```bash
cd backend
bundle install
bin/rails db:prepare
bin/rails db:seed
bin/rails server -p 3001
```

In another terminal, install and run the frontend:

```bash
cd frontend
npm install
NEXT_PUBLIC_API_URL=http://localhost:3001 npm run dev
```

Local URLs:

- Frontend: `http://localhost:3000`
- API: `http://localhost:3001/api/v1`

If the frontend runs from another origin, pass the allowed origins to Rails:

```bash
FRONTEND_ORIGINS=http://localhost:3000,http://127.0.0.1:3000 bin/rails server -p 3001
```

## Seed Data

The seed creates users for testing the main flows:

```text
Consumer: ana@coffelog.test / password
Producer: produtor@coffelog.test / password
```

## Features

- Visitors can browse coffees, coffee details, producers, and public brew logs.
- Consumers can create an account, update their profile, and log brews.
- Producers can create an account, update their profile, and add coffees to the catalog.
- Beginners can read a static guide with core concepts and next steps.

## Main Endpoints

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/me`
- `GET /api/v1/coffees`
- `POST /api/v1/coffees`
- `GET /api/v1/producers`
- `GET /api/v1/producers/:id`
- `PATCH /api/v1/producer_profile`
- `PATCH /api/v1/consumer_profile`
- `GET /api/v1/brew_logs`
- `POST /api/v1/brew_logs`
- `GET /api/v1/my/brew_logs`
- `GET /api/v1/dashboard`

## Useful Scripts

Backend:

```bash
cd backend
bin/rails test
bin/rails db:reset
```

Frontend:

```bash
cd frontend
npm run lint
npm run build
```

## Environment Variables

Backend:

- `FRONTEND_ORIGINS`: comma-separated list of origins allowed by CORS.
- `RAILS_MASTER_KEY`: key used to decrypt credentials outside local development.
- `BACKEND_DATABASE_PASSWORD`: database password used by the production configuration.

Frontend:

- `NEXT_PUBLIC_API_URL`: base URL for the Rails API. Example: `http://localhost:3001`.

## MVP Notes

- There is no checkout, payment, chat, notifications, or real image upload.
- Images are provided through `image_url`.
- JWT is stored in `localStorage` on the frontend to keep the MVP simple.
- Serialization is handled with plain Ruby classes in `app/serializers`.
