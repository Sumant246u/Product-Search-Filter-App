# ShopVault — Product Search & Filter App

A full-stack product catalog with **search**, **category filters**, **sorting**, and full **CRUD** (create, read, update, delete). Built with React, Express, and MongoDB.

![Stack](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white)
![Stack](https://img.shields.io/badge/Express-5-000000?style=flat&logo=express&logoColor=white)
![Stack](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat&logo=mongodb&logoColor=white)
![Stack](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat&logo=tailwindcss&logoColor=white)

---

## Features

- **Search** products by name or description (MongoDB text index)
- **Filter** by category: Mobile, Laptop, Watch
- **Sort** by price (low → high, high → low) or newest first
- **Pagination** on the API (configurable `page` and `limit`)
- **CRUD UI** — add, view, edit, and delete products
- **Responsive design** — modern layout with Tailwind CSS v4

---

## Project structure

```
search-filter-project/
├── backend/                 # Express API + MongoDB
│   ├── src/
│   │   ├── config/          # Database connection
│   │   ├── controller/      # Route handlers
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API routes
│   │   ├── app.js           # Express app & middleware
│   │   └── server.js        # Entry point
│   └── .env.example
├── frontend/                # React + Vite SPA
│   ├── src/
│   │   ├── api/             # Axios API client
│   │   ├── components/      # UI components
│   │   ├── pages/           # Route pages
│   │   └── utils/           # Helpers (e.g. category styles)
│   └── .env.example
├── docs/
│   └── API.md               # REST API reference
└── README.md
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (LTS recommended)
- [npm](https://www.npmjs.com/) 9+
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster (free tier works) **or** local MongoDB

---

## Quick start

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/search-filter-project.git
cd search-filter-project
```

### 2. Backend setup

```bash
cd backend
npm install
```

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

**MongoDB Atlas tips**

1. Create a cluster and database user.
2. Under **Network Access**, allow your IP (or `0.0.0.0/0` for development only).
3. Copy the connection string from **Connect → Drivers**.

Start the API:

```bash
npm run dev
```

You should see:

```
Server running on port 5000
MongoDB Connected
```

### 3. Frontend setup

Open a **new terminal**:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open the URL Vite prints (usually [http://localhost:5173](http://localhost:5173)).

If Vite uses another port (e.g. `5174`), update `CLIENT_URL` in `backend/.env` to match, then restart the backend.

---

## Environment variables

| Location | Variable | Description |
|----------|----------|-------------|
| `backend/.env` | `PORT` | API port (default `5000`) |
| `backend/.env` | `MONGO_URI` | MongoDB connection string |
| `backend/.env` | `CLIENT_URL` | Frontend origin for CORS |
| `frontend/.env` | `VITE_API_URL` | Backend base URL (e.g. `http://localhost:5000`) |

Never commit `.env` files. Use `.env.example` as a template.

---

## Available scripts

### Backend (`backend/`)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start API with nodemon (hot reload) |

### Frontend (`frontend/`)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## Frontend routes

| Path | Page | Description |
|------|------|-------------|
| `/` | Product catalog | Search, filter, sort, list |
| `/create-product` | Create | Add a new product |
| `/products/:id` | View | Single product details |
| `/edit-product/:id` | Edit | Update a product |

---

## API documentation

Full endpoint details, query parameters, and request/response examples:

**[docs/API.md](./docs/API.md)**

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, React Router 7, Vite 8, Tailwind CSS 4, Axios |
| Backend | Node.js, Express 5, Mongoose 9 |
| Database | MongoDB |
| Dev tools | Nodemon, ESLint |

---

## Troubleshooting

| Problem | Likely cause | Fix |
|---------|--------------|-----|
| `ERR_CONNECTION_REFUSED` | Backend not running | Run `npm run dev` in `backend/` |
| CORS error in browser | Wrong `CLIENT_URL` | Match frontend URL in `backend/.env` |
| Create fails: category required | Empty category | Select a category in the form |
| `MongoDB connection failed` | Atlas IP / URI | Whitelist IP; check `MONGO_URI` |
| Stuck on "Loading..." on View/Edit | API route or ID issue | Ensure backend has GET `/api/products/:id` |
| Delete does nothing | Backend or click handler | Confirm DELETE route; refresh after fix |

---

## Pushing to GitHub

1. Create a new repository on GitHub (empty, no README if you use this one).

2. From the project root:

```bash
git init
git add .
git commit -m "Initial commit: ShopVault product search and filter app"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

3. Confirm `.env` files are **not** staged (`git status` should not list `backend/.env` or `frontend/.env`).

---

## License

ISC

---

## Author

Your name — update this section before publishing.
