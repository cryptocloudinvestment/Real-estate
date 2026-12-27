# OIK OPTIMUM CONCEPT Website

A real-estate and construction consultancy website for OIK Optimum Concept Nig. Ltd.

## Features

- Company, services, portfolio, testimonials, opening hours, and FAQ content
- Consultation and viewing inquiry form
- SQLite-backed inquiry storage
- Administrator-protected inquiry viewing, status updates, and deletion

## Configuration

Copy `.env.example` to `.env` and configure:

- `PORT` - Optional server port (defaults to `4178`)
- `INQUIRIES_ADMIN_TOKEN` - Required token for managing submitted inquiries
- `ADMIN_PASSCODE` - Optional fallback token for inquiry administration

Set `INQUIRIES_ADMIN_TOKEN` to a strong, unique secret. Open **View Submitted Inquiries** in the footer and enter the token when prompted.

## Database Storage

Consultation submissions are stored in `data/oik_optimum.db` using Node's native `node:sqlite` with WAL mode enabled.

The `data/` directory should be backed by persistent storage in production.

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm start
```

The Express server (`server.ts`) serves both the `/api/*` backend and the compiled Vite frontend (`dist/`) on port `4178` (or `process.env.PORT`).
