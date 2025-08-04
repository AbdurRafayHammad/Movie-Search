# 🎬 React Movie Search App

A sleek and responsive movie search application built using **React**, **TailwindCSS**, and **The Movie Database (TMDB) API**. Users can:

- 🔍 Search for movies
- ❤️ Add/remove favourites (saved to localStorage)
- 🎥 View detailed movie info (overview, runtime, rating, release date)
- 👥 View cast members (top 10)
  
## 🚀 Features

- Responsive UI with modern styling (TailwindCSS)
- Calls TMDB API to fetch:
  - Movie search results
  - Movie details
  - Cast details
- Favourite movies saved in `localStorage`
- Routing using `react-router-dom`
- Cast displayed with images, names, and character roles

---

## 🧪 Tech Stack

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/) (for blazing fast dev environment)
- [Tailwind CSS](https://tailwindcss.com/)
- [TMDB API](https://www.themoviedb.org/)
- [React Router](https://reactrouter.com/)

---

## 🔑 API Setup

1. Create a free account at [TMDB](https://www.themoviedb.org/).
2. Navigate to **Settings > API** and generate a new API key.
3. Replace your API key in your code:

```js
const API_KEY = "YOUR_TMDB_API_KEY";
