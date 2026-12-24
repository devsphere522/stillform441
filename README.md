# frameforge - my designer portfolio website

```
frameforge/
├── frontend/   React + Vite + Tailwind site
└── backend/    Express API for the contact form
```

## Run locally

```sh
npm run install:all
cp backend/.env.example backend/.env   # optional: fill in SMTP settings
npm run dev:backend                    # http://localhost:4000
npm run dev:frontend                   # http://localhost:5173 (second terminal)
```

In development the frontend forwards `/api` requests to the backend.

## API

| Method | Path           | Body                                  |
| ------ | -------------- | ------------------------------------- |
| GET    | `/api/health`  |                                       |
| POST   | `/api/contact` | `name`, `email`, `service`, `message` |

Messages are appended to `backend/data/messages.jsonl`, and emailed too if SMTP is configured.

## Deploy

- **Frontend:** set the host's root directory to `frontend`, build with `npm run build`, publish `dist`.
  Set `VITE_API_URL` to the backend's URL if it is on a different domain.
- **Backend:** set the root directory to `backend`, build with `npm run build`, start with `npm start`.
  Set the variables from `.env.example`, with `CORS_ORIGIN` set to the site's address.
  Use a persistent disk or configure SMTP, otherwise saved messages can be lost on redeploy.
