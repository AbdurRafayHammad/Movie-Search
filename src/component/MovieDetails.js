import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const API_KEY = 'bba5e367c2b7c23338a3990783b9e726';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`);
      const data = await res.json();
      setMovie(data);
    };

    const fetchMovieCredits = async () => {
      const res = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`);
      const data = await res.json();
      setCast(data.cast?.slice(0, 10) || []);
    };

    fetchMovieDetails();
    fetchMovieCredits();
  }, [id]);

  if (!movie) return <div>Loading...</div>;

  return (
    <div className="movie-details-page" style={{ padding: '2rem' }}>
      <h2>{movie.title}</h2>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        style={{ width: '300px' }}
      />
      <p><strong>Overview:</strong> {movie.overview}</p>
      <p><strong>Release Date:</strong> {movie.release_date}</p>
      <p><strong>Rating:</strong> {movie.vote_average}</p>
      <p><strong>Runtime:</strong> {movie.runtime} min</p>

      <h3 style={{ marginTop: '2rem' }}>Top Cast</h3>
      {cast.length > 0 ? (
        <ul>
          {cast.map((actor) => (
            <li key={actor.cast_id}>
              {actor.name} as <i>{actor.character}</i>
            </li>
          ))}
        </ul>
      ) : (
        <p>No cast available</p>
      )}
    </div>
  );
};

export default MovieDetails;
