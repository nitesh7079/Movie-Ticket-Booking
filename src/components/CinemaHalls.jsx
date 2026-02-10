import { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../utils/localStorage';
import { cinemaHalls } from '../data/mockData';
import './CinemaHalls.css';

function CinemaHalls() {
  const { movieId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [halls, setHalls] = useState([]);
  const movie = location.state?.movie;
  const city = location.state?.city;

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      navigate('/login');
    } else {
      setCurrentUser(user);
    }
  }, [navigate]);

  useEffect(() => {
    if (city && cinemaHalls[city]) {
      setHalls(cinemaHalls[city]);
    }
  }, [city]);

  const handleCinemaClick = (cinema) => {
    navigate(`/show-timings/${movieId}/${cinema.id}`, {
      state: { movie, city, cinema }
    });
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  if (!currentUser || !movie) {
    return null;
  }

  return (
    <div className="cinema-container">
      <header className="cinema-header">
        <div className="header-content">
          <button onClick={handleBack} className="back-button">
            ← Back to Movies
          </button>
          <h1>Select Cinema Hall</h1>
        </div>
      </header>

      <div className="cinema-main">
        <div className="movie-summary">
          <img src={movie.poster} alt={movie.title} className="summary-poster" />
          <div className="summary-info">
            <h2>{movie.title}</h2>
            <p>📍 {city}</p>
            <p>⭐ {movie.rating} | 🗣️ {movie.language} | 📅 {movie.year}</p>
          </div>
        </div>

        <div className="cinema-list">
          <h3>Available Cinema Halls in {city}</h3>
          {halls.length === 0 ? (
            <div className="no-cinemas">
              <p>No cinema halls available in this city.</p>
            </div>
          ) : (
            <div className="cinema-grid">
              {halls.map(cinema => (
                <div
                  key={cinema.id}
                  className="cinema-card"
                  onClick={() => handleCinemaClick(cinema)}
                >
                  <div className="cinema-icon">🎭</div>
                  <h4 className="cinema-name">{cinema.name}</h4>
                  <p className="cinema-location">📍 {cinema.location}</p>
                  <button className="select-button">Select Hall</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CinemaHalls;
