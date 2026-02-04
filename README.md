# Giphy Clone 🎬

A feature-rich **Giphy Clone** built with **React** and **Redux Toolkit**, including authentication, protected routes, favourites, and GIF browsing using the Giphy API.

This project focuses on **real-world frontend architecture**, not just UI.

---

## 🚀 Features

### 🎥 GIF Functionality

- Trending GIFs
- Search GIFs by keyword
- Browse GIFs by category
- Single GIF page with related GIFs

### ❤️ Favourites

- Add / remove favourites
- Prevent duplicates
- Persist favourites using localStorage
- Favourites count badge in header
- Protected favourites page (login required)

### 🔐 Authentication (Frontend)

- Login UI
- Logout
- Auth state managed with Redux
- Protected routes (`/favourites`)
- Persist login across refresh (localStorage)
- Role-ready auth structure (user / admin)

### 🧭 Routing

- React Router v6
- Layout-based routing
- Nested routes with `<Outlet />`
- Custom Not Found page

---

## 🧱 Tech Stack

- **React**
- **Redux Toolkit**
  - `createSlice`
- **React Router v6**
- **Tailwind CSS**
- **Lucide React Icons**
- **Giphy API** (`@giphy/js-fetch-api`)
- **localStorage**

---

## 📁 Pages

- Homepage (Trending GIFs)
- Search Page
- Categories Page
- Single GIF Page
- Favourites Page (Protected)
- Login Page
- Register Page (UI only)
- Not Found Page

---

## 🗂 Redux State Shape

```js
gifs: {
  loading: boolean,
  gifs: [],
  trendingGifs: [],
  singleGif: null,
  relatedGifs: [],
  favourites: [],
  error: null
}

auth: {
  isAuthenticated: boolean,
  user: {
    email: string,
    role: string
  } | null
}
```

🔒 Authentication Flow

Login updates Redux auth state

Auth state persists using localStorage

Protected routes redirect unauthenticated users to /login

Logout clears auth state and persistence

🛠 Setup & Run Locally
git clone https://github.com/your-username/giphy-clone-react-redux-auth.git
cd giphy-clone-react-redux-auth
npm install
npm run dev

Create a .env file:

VITE_GIPHY_KEY=your_giphy_api_key
🧠 Key Learnings

Redux Toolkit state management

Real-world React Router v6 patterns

Protected routes & auth flow

Persistent state with localStorage

Debugging Vite & import issues

Clean component architecture

👤 Author

Amey Gaikwad
Frontend Developer (React)
