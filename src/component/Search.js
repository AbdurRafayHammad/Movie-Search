import React from 'react';
import './Search.css'; // Make sure this file exists

const Search = ({
  searchType,
  setSearchType,
  searchTerm,
  setSearchTerm,
  onSearch,
  showFavorites,
  setShowFavorites,
}) => {
  return (
    <div className="search-container">
      <div className="search-controls">
        <select value={searchType} onChange={(e) => setSearchType(e.target.value)}>
          <option value="title">Title</option>
          <option value="year">Year</option>
          <option value="popular">Popular</option>
        </select>

        <input
          type="text"
          placeholder={
            searchType === 'year'
              ? 'Enter release year'
              : searchType === 'popular'
              ? 'Popular movies'
              : 'Search for movies'
          }
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          disabled={searchType === 'popular'}
        />

        <button onClick={onSearch}>🔍 Search</button>

        <button
          className={`fav-btn ${showFavorites ? 'active' : ''}`}
          onClick={() => setShowFavorites(!showFavorites)}
        >
          ❤️ {showFavorites ? 'Hide Favorites' : 'View Favorites'}
        </button>
      </div>
    </div>
  );
};

export default Search;
