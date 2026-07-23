# Assignment Requirements Checklist

This document maps the project requirements to the Wakkie implementation.

## 1. Login Screen

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Responsive login screen | Done | `LoginForm.jsx`, `App.css` (`.login-page`, `.login-card`) |
| Username field | Done | Controlled input in `LoginForm.jsx` |
| Password field | Done | Controlled input in `LoginForm.jsx` |
| Remember Me checkbox | Done | Persists token in `localStorage` (checked) or `sessionStorage` (unchecked) |
| Form validation | Done | Empty-field and invalid-credential checks with `react-toastify` |
| Social login buttons (optional) | Done (UI) | Google, Facebook, and X buttons in `LoginForm.jsx` |
| Forgot Password link (optional) | Not implemented | — |

## 2. JSONPlaceholder CRUD

| Operation | Status | Implementation |
|-----------|--------|----------------|
| **Create** | Done | `createPost()` in `postsApi.js`, `Postform.jsx`, floating `+` button |
| **Read (list)** | Done | `getAllPosts()`, `getPosts()` — `Posts.jsx`, `Myposts.jsx` |
| **Read (single)** | Not implemented | No `/posts/:id` detail page |
| **Update** | Done | `updatePost()` — Edit button on `Myposts.jsx` |
| **Delete** | Done | `deletePost()` — Delete button on `Myposts.jsx` |

## 3. Design and Responsiveness

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Polished UI | Done | Custom CSS theme (slate/blue palette) |
| Responsive layout | Done | Sidebar collapse on mobile, flexible forms and cards |
| NavBar + SideBar | Done | `Layout.jsx`, `NavBar.jsx`, `SideBar.jsx` |
| Loading/error states | Done | All post pages show loading and error messages |

## 4. Reactivity and State Management

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Reactive UI | Done | React `useState`, `useEffect`, `useCallback` |
| Form state | Done | Login and post forms |
| List state updates after CRUD | Done | State updated after create, update, delete |
| Toast notifications | Done | `react-toastify` |
| Protected auth state | Done | `ProtectedRoute.jsx`, token in storage |

## 5. Pagination and Optimization

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Pagination | Done | `Pagination.jsx`, `usePagination.js` |
| Posts page (10 per page) | Done | `Posts.jsx` |
| My Posts page (5 per page) | Done | `Myposts.jsx` |
| Page numbers + Prev/Next | Done | `Pagination.jsx` |
| Item count display | Done | "Showing X–Y of Z" |

## 6. Caching and Latency Reduction

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Response caching | Done | `postsCache.js` (localStorage) |
| Cache TTL | Done | 5-minute expiration |
| Cache sync on CRUD | Done | Cache updated in `postsApi.js` after mutations |
| Cache indicator | Done | "Loaded from cache" badge |
| Manual refresh | Done | Refresh button bypasses cache |

## 7. SPA Requirement

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Single Page Application | Done | React + `react-router-dom` with `BrowserRouter` |
| Client-side routing | Done | `App.js` route definitions |
| No full page reloads on navigation | Done | React Router `Link` / `NavLink` / `navigate()` |

## 8. Extra Credit (Optional)

| Feature | Status | Implementation |
|---------|--------|----------------|
| In-app authentication | Done | Login, token storage, protected routes, logout |
| Commenting | Not implemented | — |
| Transitions and animations | Partial | CSS hover/focus transitions only |

## 9. Submission

| Requirement | Status | Notes |
|-------------|--------|-------|
| Push to GitHub | Done | Repository: `nightmare256-w/wakkie` |
| README | Done | `README.md` |
| Requirements documentation | Done | This file |

## System Requirements

| Dependency | Version |
|------------|---------|
| Node.js | 18+ (20+ recommended) |
| npm | 9+ |
| React | 19.x |
| React Router DOM | 7.x |

Install all npm dependencies with:

```bash
npm install
```
