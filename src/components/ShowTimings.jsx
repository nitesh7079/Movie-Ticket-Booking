import { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { getCurrentUser, saveBooking } from '../utils/localStorage';
import { showTimings } from '../data/mockData';
import './ShowTimings.css';

function ShowTimings() {
  const { movieId, cinemaId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  
  const movie = location.state?.movie;
  const city = location.state?.city;
  const cinema = location.state?.cinema;

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      navigate('/login');
    } else {
      setCurrentUser(user);
    }

    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    setSelectedDate(today);
  }, [navigate]);

  const handleBooking = () => {
    if (!selectedTime) {
      alert('Please select a show time');
      return;
    }

    const bookingData = {
      userEmail: currentUser.email,
      userName: currentUser.name,
      movieId: movie.id,
      movieTitle: movie.title,
      city: city,
      cinemaName: cinema.name,
      cinemaLocation: cinema.location,
      showDate: selectedDate,
      showTime: selectedTime
    };

    saveBooking(bookingData);
    setShowSuccess(true);

    // Redirect to dashboard after 3 seconds
    setTimeout(() => {
      navigate('/dashboard');
    }, 3000);
  };

  const handleBack = () => {
    navigate(`/cinema-halls/${movieId}`, { state: { movie, city } });
  };

  if (!currentUser || !movie || !cinema) {
    return null;
  }

  if (showSuccess) {
    return (
      <div className="success-container">
        <div className="success-card">
          <div className="success-icon">✅</div>
          <h1>Booking Successful!</h1>
          <p className="success-message">
            Your ticket has been successfully booked.
          </p>
          <div className="booking-details">
            <h3>Booking Details:</h3>
            <p><strong>Movie:</strong> {movie.title}</p>
            <p><strong>Cinema:</strong> {cinema.name}</p>
            <p><strong>Location:</strong> {cinema.location}, {city}</p>
            <p><strong>Date:</strong> {new Date(selectedDate).toLocaleDateString()}</p>
            <p><strong>Time:</strong> {selectedTime}</p>
          </div>
          <p className="redirect-message">Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="timings-container">
      <header className="timings-header">
        <div className="header-content">
          <button onClick={handleBack} className="back-button">
            ← Back to Cinema Halls
          </button>
          <h1>Select Show Timing</h1>
        </div>
      </header>

      <div className="timings-main">
        <div className="booking-summary">
          <img src={movie.poster} alt={movie.title} className="summary-poster" />
          <div className="summary-details">
            <h2>{movie.title}</h2>
            <p>🎭 {cinema.name}</p>
            <p>📍 {cinema.location}, {city}</p>
            <p>⭐ {movie.rating} | 🗣️ {movie.language}</p>
          </div>
        </div>

        <div className="date-selection">
          <h3>Select Date</h3>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="date-input"
          />
        </div>

        <div className="time-selection">
          <h3>Select Show Time</h3>
          <div className="time-slots">
            {showTimings.map((time, index) => (
              <button
                key={index}
                className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        <div className="booking-action">
          <button
            onClick={handleBooking}
            className="book-button"
            disabled={!selectedTime}
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShowTimings;
