# My Express App Starter

A simple Express starter template with a clean folder structure and built-in auth support.

## Folder structure

```
src/
├── config/
│   └── db.js
├── controllers/
│   └── auth.controller.js
├── routes/
│   └── auth.routes.js
├── middlewares/
│   ├── auth.middleware.js
│   ├── asyncHandler.js
│   └── error.middleware.js
├── models/
│   └── user.model.js
├── services/
│   └── auth.service.js
├── utils/
│   ├── apiError.js
│   ├── apiResponse.js
│   └── jwt.js
├── app.js
└── server.js
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file with the following values:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/my-express-app
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

3. Run in development mode:

```bash
npm run dev
```

4. Optional: update dependencies to the latest versions using `npm-check-updates`:

```bash
npm install -g npm-check-updates
ncu -u
npm install
```

## Features

- Express app with CORS and cookie parsing
- JWT auth with token support via `Authorization` header or cookie
- Username + email registration
- Centralized async error handling with `ApiError` and `ApiResponse`

## Endpoints

- `POST /api/auth/register`
  - body: `{ "username": "johndoe", "email": "john@example.com", "password": "secret" }`
- `POST /api/auth/login`
  - body: `{ "email": "john@example.com", "password": "secret" }`
- `GET /api/auth/profile`
  - requires `Authorization: Bearer <token>` or cookie token
