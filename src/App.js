// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './component/Home'; // Use Home instead of Search
import MovieDetails from './component/MovieDetails'; // Movie details page
import Favourites from './component/Favourites';
import CastDetails from './component/CastDetails';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
<Route path="/favourites" element={<Favourites />} />
<Route path="/cast/:id" element={<CastDetails />} />

      </Routes>
    </Router>
  );
}

export default App;
