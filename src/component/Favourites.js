// src/component/Favourites.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Favourites = () => {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const storedFavourites = JSON.parse(localStorage.getItem('favourites')) || [];
    setFavourites(storedFavourites);
  }, []);

  const removeFavourite = (id) => {
    const updated = favourites.filter(movie => movie.id !== id);
    localStorage.setItem('favourites', JSON.stringify(updated));
    setFavourites(updated);
  };

  return (
    <div className="p-4 text-white">
      <h1 className="text-3xl font-bold mb-4">Your Favourites</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {favourites.map(movie => (
          <div key={movie.id} className="bg-gray-800 p-4 rounded-lg shadow">
            <Link to={`/movie/${movie.id}`}>
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="rounded-md mb-2"
              />
            </Link>
            <h2 className="text-lg">{movie.title}</h2>
            <button
              onClick={() => removeFavourite(movie.id)}
              className="mt-2 text-red-400 hover:text-red-600"
            >
              Remove ❤️
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favourites;
