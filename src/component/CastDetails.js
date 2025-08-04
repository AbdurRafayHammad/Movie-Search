// src/components/CastDetails.js
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_KEY = "bba5e367c2b7c23338a3990783b9e726"; // Replace this

const CastDetails = () => {
  const { id } = useParams();
  const [cast, setCast] = useState([]);

  useEffect(() => {
    const fetchCast = async () => {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`
      );
      const data = await res.json();
      setCast(data.cast.slice(0, 10));
    };
    fetchCast();
  }, [id]);

  return (
    <div className="p-6 text-white min-h-screen bg-gradient-to-b from-gray-900 to-black">
      <h2 className="text-4xl font-bold mb-8 text-center tracking-wide">🎬 Top Cast Members</h2>
      
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {cast.map((member) => (
          <div
            key={member.id}
            className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 text-center p-4"
          >
            <img
              src={
                member.profile_path
                  ? `https://image.tmdb.org/t/p/w185${member.profile_path}`
                  : "https://via.placeholder.com/185x278?text=No+Image"
              }
              alt={member.name}
              className="rounded-lg w-full object-cover mb-3"
            />
            <h3 className="text-lg font-semibold">{member.name}</h3>
            <p className="text-sm text-gray-400 italic">{member.character}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg text-sm font-medium transition"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default CastDetails;
