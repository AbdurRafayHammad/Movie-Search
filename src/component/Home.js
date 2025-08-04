import React, { useState, useEffect } from 'react';
import '../App.css';
import Search from './Search';
import MovieCard from './MovieCard';

const API_KEY = 'bba5e367c2b7c23338a3990783b9e726';

const Home = () => {
  const [searchType, setSearchType] = useState('title');
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem('favorites');
    return stored ? JSON.parse(stored) : [];
  });
  const [showFavorites, setShowFavorites] = useState(false);

  const searchMovies = async () => {
    let url = '';

    if (searchType === 'title') {
      url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchTerm}`;
    } else if (searchType === 'year') {
      url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&primary_release_year=${searchTerm}`;
    } else if (searchType === 'popular') {
      url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    let results = data.results || [];

    if (searchType === 'title' && searchTerm.length === 1) {
      results = results.filter((movie) =>
        movie.title?.toLowerCase().startsWith(searchTerm.toLowerCase())
      );
    }

    setMovies(results);
  };

  const toggleFavorite = (movie) => {
    const exists = favorites.find((fav) => fav.id === movie.id);
    let updatedFavs;

    if (exists) {
      updatedFavs = favorites.filter((fav) => fav.id !== movie.id);
    } else {
      updatedFavs = [...favorites, movie];
    }

    setFavorites(updatedFavs);
    localStorage.setItem('favorites', JSON.stringify(updatedFavs));
  };

  useEffect(() => {
    const loadPopular = async () => {
      const url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();
      setMovies(data.results || []);
    };

    loadPopular();
  }, []);

  return (
    <div className="app">
      <h1>Movie Search App</h1>

      <Search
        searchType={searchType}
        setSearchType={setSearchType}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSearch={searchMovies}
        showFavorites={showFavorites}
        setShowFavorites={setShowFavorites}
      />

      {(showFavorites ? favorites : movies).length > 0 ? (
        <div className="container">
          {(showFavorites ? favorites : movies).map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={favorites.some((fav) => fav.id === movie.id)}
              toggleFavorite={toggleFavorite}
              onClick={() => {}} // placeholder or remove if not needed
            />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No movies found</h2>
        </div>
      )}
    </div>
  );
};



export default Home;
