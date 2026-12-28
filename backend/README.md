# Vahanex Backend

MongoDB-backed Express API for Vahanex.

## Setup

1. Copy `.env.example` to `.env`.
2. Set `MONGODB_URI`, `JWT_SECRET`, admin email and password.
3. Install dependencies:

```bash
npm install
```

4. Create the initial admin:

```bash
npm run seed:admin
```

5. Start the server:

```bash
npm run dev
```

## API

- `GET /api/health` - Server and database setup status
- `POST /api/auth/login` - Admin login
- `POST /api/auth/signup` - Create admin account
- `POST /api/demo-requests` - Save a demo request
- `GET /api/demo-requests` - List requests (requires Bearer token)
