import { useParams, useNavigate } from 'react-router-dom';
import { MOVIES_DATA, CINEMAS_DATA } from './data';

const BookingSummary = ({ user }) => {
    const { movieId, cinemaId, date, time } = useParams();
    const navigate = useNavigate();
    const movie = MOVIES_DATA.find(m => m.id === parseInt(movieId));
    const cinema = CINEMAS_DATA.find(c => c.id === parseInt(cinemaId));

    const decodedDate = decodeURIComponent(date);
    const decodedTime = decodeURIComponent(time);

    const TICKET_PRICE = 350;

    if (!movie || !cinema) return <div className="container">Invalid selection</div>;

    const handleConfirm = () => {
        if (!user) {
            alert('Please login to confirm your booking');
            navigate('/login');
            return;
        }

        const newBooking = {
            id: Date.now(),
            movieId: movie.id,
            movieTitle: movie.title,
            movieImage: movie.image,
            cinemaId: cinema.id,
            cinemaName: cinema.name,
            cinemaLocation: cinema.location,
            city: cinema.city,
            date: decodedDate,
            time: decodedTime,
            seats: ['General Admission'],
            amount: TICKET_PRICE,
            userId: user.id,
            bookedAt: new Date().toISOString()
        };

        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        bookings.push(newBooking);
        localStorage.setItem('bookings', JSON.stringify(bookings));

        navigate('/success');
    };

    const handleClose = () => {
        navigate(-1);
    };

    return (
        <div className="booking-modal-overlay" onClick={handleClose}>
            <div className="booking-modal" onClick={e => e.stopPropagation()}>
                <button className="booking-modal-close" onClick={handleClose}>✕</button>

                <div className="booking-modal-header">
                    <img
                        src={movie.image}
                        alt={movie.title}
                        className="booking-modal-poster"
                    />
                    <div className="booking-modal-info">
                        <h3>{movie.title}</h3>
                        <p>{movie.genre} • {movie.language}</p>
                        <p>{movie.duration}</p>
                    </div>
                </div>

                <div className="booking-modal-body">
                    <div className="booking-modal-row">
                        <span className="booking-modal-label">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            Cinema
                        </span>
                        <span className="booking-modal-value">{cinema.name}</span>
                    </div>
                    <div className="booking-modal-row">
                        <span className="booking-modal-label">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            Location
                        </span>
                        <span className="booking-modal-value">{cinema.location}, {cinema.city}</span>
                    </div>
                    <div className="booking-modal-row">
                        <span className="booking-modal-label">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            Date
                        </span>
                        <span className="booking-modal-value">{decodedDate}</span>
                    </div>
                    <div className="booking-modal-row">
                        <span className="booking-modal-label">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            Time
                        </span>
                        <span className="booking-modal-value">{decodedTime}</span>
                    </div>
                    <div className="booking-modal-row">
                        <span className="booking-modal-label">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                            Ticket Type
                        </span>
                        <span className="booking-modal-value">General Admission</span>
                    </div>
                </div>

                <div className="booking-modal-total">
                    <span>Total Amount</span>
                    <span className="booking-modal-total-amount">₹{TICKET_PRICE}</span>
                </div>

                <div className="booking-modal-footer">
                    <button
                        className="btn btn-primary"
                        onClick={handleConfirm}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20,6 9,17 4,12"></polyline>
                        </svg>
                        Confirm Booking
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingSummary;
