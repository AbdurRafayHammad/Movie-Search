import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";

const MovieCard = ({ movie, isFavorite, toggleFavorite }) => {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${movie.id}?api_key=bba5e367c2b7c23338a3990783b9e726`
        );
        const data = await response.json();
        setDetails(data);
      } catch (error) {
        console.error('Error fetching movie details:', error);
      }
    };

    fetchMovieDetails();
  }, [movie.id]);

  return (
    <div className="movie" style={{ position: 'relative' }}>
      {/* Heart Icon */}
      <button
        onClick={() => toggleFavorite(movie)}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          fontSize: '24px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          zIndex: 1
        }}
        title={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>

<div className="space-y-1">
        <h3 className="text-lg font-semibold">{movie.title}</h3>
        <p className="text-sm text-gray-300">📅 {movie.release_date || 'Unknown date'}</p>
        <p className="text-sm text-gray-300">⭐ {movie.vote_average || 'N/A'}</p>
        <p className="text-sm text-gray-300">
          ⏱️ {details?.runtime ? `${details.runtime} min` : 'Loading...'}
        </p>
        <Link
  to={`/cast/${movie.id}`}
  className="mt-2 inline-bloc bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 px-4 rounded-md transition duration-300"
>
  🎭 View Cast
</Link>
      </div>

      {/* ✅ Only keep the clickable image inside the Link */}
      <Link to={`/movie/${movie.id}/cast`}>
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : 'https://via.placeholder.com/400x600?text=No+Image'
          }
          alt={movie.title}
          className="rounded-lg w-full h-auto shadow-lg cursor-pointer"
        />
      </Link>


    </div>
  );
};

export default MovieCard;
