# Server Setup

## Install

```bash
npm install
```

## Environment Variables

- `PORT`: API port
- `CLIENT_URL`: frontend URL for CORS
- `DATABASE_URL`: Supabase Postgres connection string
- `JWT_SECRET`: secret used to sign JWT tokens
- `JWT_EXPIRES_IN`: token expiry like `7d`

## Scripts

- `npm run dev`: start in development with nodemon
- `npm start`: start in production

## Render Deployment

1. Push this repo to GitHub.
2. Create a new Web Service on Render.
3. Root directory: `server`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables from `.env.example`
