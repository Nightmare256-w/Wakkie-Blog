# Wakkie

A responsive React single-page application (SPA) with login, protected routes, and full CRUD for posts using the [JSONPlaceholder](https://jsonplaceholder.typicode.com) API.

## Features

- **Login screen** — username/password, Remember Me, form validation, toast feedback, social login UI
- **Authentication** — protected routes, session/local storage tokens, logout
- **Posts feed** — browse all posts with pagination and caching
- **My Posts** — full CRUD (Create, Read, Update, Delete) for user posts
- **Pagination** — page controls with item counts on both post pages
- **Caching** — localStorage cache with 5-minute TTL to reduce API latency
- **Responsive layout** — sidebar, navbar, mobile-friendly design

## Demo credentials

| Field    | Value     |
|----------|-----------|
| Username | `admin`   |
| Password | `123456`  |

## Tech stack

- React 19
- React Router 7
- React Toastify
- React Icons
- JSONPlaceholder REST API
- CSS (custom, no UI framework)

## Getting started

### Prerequisites

- Node.js 18+ (Node 20+ recommended)
- npm

### Installation

```bash
git clone https://github.com/nightmare256-w/wakkie.git
cd wakkie
npm install
```

### Run locally

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
```

## Project structure

```
src/
├── api/
│   └── postsApi.js       # CRUD API calls
├── components/
│   ├── Floatingbtn.jsx   # Floating add-post button
│   ├── Layout.jsx        # App shell (sidebar + navbar)
│   ├── LoginForm.jsx     # Login form
│   ├── NavBar.jsx
│   ├── Pagination.jsx
│   ├── Postform.jsx      # Create/edit post modal
│   ├── ProtectedRoute.jsx
│   └── SideBar.jsx
├── hooks/
│   └── usePagination.js
├── pages/
│   ├── Login.jsx
│   ├── Myposts.jsx       # CRUD page
│   └── Posts.jsx         # All posts feed
└── utils/
    └── postsCache.js     # localStorage caching
```

## Routes

| Path       | Description              | Auth required |
|------------|--------------------------|---------------|
| `/`        | Login                    | No            |
| `/login`   | Login                    | No            |
| `/posts`   | All posts (paginated)    | Yes           |
| `/myposts` | My posts with CRUD       | Yes           |

## API

Uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/guide/):

- `GET /posts` — list all posts
- `GET /posts?userId=1` — list user posts
- `POST /posts` — create post
- `PUT /posts/:id` — update post
- `DELETE /posts/:id` — delete post

> Note: JSONPlaceholder is a fake API. Create/update/delete responses are simulated; changes persist in app state and localStorage cache until refresh.

## Author

nightmare256-w
