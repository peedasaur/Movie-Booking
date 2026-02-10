import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Success = () => {
    const navigate = useNavigate();
    const [booking, setBooking] = useState(null);
    const [showConfetti, setShowConfetti] = useState(true);

    useEffect(() => {
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        if (bookings.length > 0) {
            setBooking(bookings[bookings.length - 1]);
        }
        const timer = setTimeout(() => setShowConfetti(false), 4000);
        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        navigate('/');
    };

    return (
        <div className="booking-modal-overlay" onClick={handleClose}>
            {showConfetti && (
                <div className="confetti-container">
                    {[...Array(50)].map((_, i) => (
                        <div
                            key={i}
                            className="confetti"
                            style={{
                                left: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 3}s`,
                                backgroundColor: ['#e50914', '#46d369', '#f5c518', '#9d4edd', '#fff'][Math.floor(Math.random() * 5)]
                            }}
                        />
                    ))}
                </div>
            )}

            <div className="booking-modal success-modal" onClick={e => e.stopPropagation()}>
                <button className="booking-modal-close" onClick={handleClose}>✕</button>

                <div style={{ textAlign: 'center', padding: '32px 28px 0' }}>
                    <div className="success-icon">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                            <polyline points="20,6 9,17 4,12"></polyline>
                        </svg>
                    </div>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', marginBottom: '8px' }}>Booking Confirmed!</h2>
                    <p style={{ color: 'var(--text-gray)', fontSize: '0.95rem', marginBottom: '0' }}>
                        Your ticket has been booked. Enjoy the movie!
                    </p>
                </div>

                {booking && (
                    <>
                        <div className="booking-modal-header" style={{ paddingTop: '20px' }}>
                            <img
                                src={booking.movieImage}
                                alt={booking.movieTitle}
                                className="booking-modal-poster"
                            />
                            <div className="booking-modal-info">
                                <h3>{booking.movieTitle}</h3>
                                <p>{booking.cinemaName}</p>
                                <p>{booking.cinemaLocation}</p>
                            </div>
                        </div>

                        <div className="booking-modal-body">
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
                                <span className="booking-modal-value">{booking.date}</span>
                            </div>
                            <div className="booking-modal-row">
                                <span className="booking-modal-label">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <polyline points="12 6 12 12 16 14"></polyline>
                                    </svg>
                                    Time
                                </span>
                                <span className="booking-modal-value">{booking.time}</span>
                            </div>
                            <div className="booking-modal-row">
                                <span className="booking-modal-label">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M4 4h7V2H4a2 2 0 0 0-2 2v7h2V4zm16-2h-7v2h7v7h2V4a2 2 0 0 0-2-2zM4 13H2v7a2 2 0 0 0 2 2h7v-2H4v-7zm16 7h-7v2h7a2 2 0 0 0 2-2v-7h-2v7z"></path>
                                    </svg>
                                    Seats
                                </span>
                                <span className="booking-modal-value">{booking.seats.join(', ')}</span>
                            </div>
                        </div>

                        <div className="booking-modal-total">
                            <span>Total Paid</span>
                            <span className="booking-modal-total-amount">₹{booking.amount}</span>
                        </div>

                        <div className="booking-modal-footer" style={{ display: 'flex', gap: '12px' }}>
                            <button
                                className="btn btn-primary"
                                onClick={() => navigate('/profile')}
                                style={{ flex: 1 }}
                            >
                                My Bookings
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={() => navigate('/')}
                                style={{ flex: 1 }}
                            >
                                Browse Movies
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Success;
