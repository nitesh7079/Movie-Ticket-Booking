import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../utils/localStorage';
import { movies, cities } from '../data/mockData';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [filteredMovies, setFilteredMovies] = useState(movies);
  const [selectedCity, setSelectedCity] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      navigate('/login');
    } else {
      setCurrentUser(user);
    }
  }, [navigate]);

  useEffect(() => {
    let filtered = movies;

    // Filter by city
    if (selectedCity) {
      filtered = filtered.filter(movie => movie.cities.includes(selectedCity));
    }

    // Filter by movie name
    if (searchQuery) {
      filtered = filtered.filter(movie =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredMovies(filtered);
  }, [selectedCity, searchQuery]);

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const handleMovieClick = (movie) => {
    if (!selectedCity) {
      alert('Please select a city first');
      return;
    }
    navigate(`/cinema-halls/${movie.id}`, { state: { movie, city: selectedCity } });
  };

  if (!currentUser) {
    return null;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1 className="dashboard-title">🎬 Movie Booking</h1>
          <div className="user-section">
            <span className="welcome-text">Welcome, {currentUser.name}!</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-main">
        <div className="filters-section">
          <div className="filter-group">
            <label htmlFor="city-filter">Filter by City:</label>
            <select
              id="city-filter"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="filter-select"
            >
              <option value="">All Cities</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="movie-search">Search Movie:</label>
            <input
              id="movie-search"
              type="text"
              placeholder="Search by movie name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="movies-grid">
          {filteredMovies.length === 0 ? (
            <div className="no-movies">
              <p>No movies found. Try adjusting your filters.</p>
            </div>
          ) : (
            filteredMovies.map(movie => (
              <div
                key={movie.id}
                className="movie-card"
                onClick={() => handleMovieClick(movie)}
              >
                <img src={movie.poster} alt={movie.title} className="movie-poster" />
                <div className="movie-info">
                  <h3 className="movie-title">{movie.title}</h3>
                  <div className="movie-details">
                    <span className="movie-year">📅 {movie.year}</span>
                    <span className="movie-rating">⭐ {movie.rating}</span>
                  </div>
                  <span className="movie-language">🗣️ {movie.language}</span>
                  <div className="movie-cities">
                    <small>Available in: {movie.cities.join(', ')}</small>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
