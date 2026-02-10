import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Summary = ({ user }) => {
    const navigate = useNavigate();
    const [booking, setBooking] = useState(null);

    useEffect(() => {
        const pending = JSON.parse(localStorage.getItem('pendingBooking'));
        if (!pending) {
            navigate('/');
            return;
        }
        setBooking(pending);
    }, []);

    const handleConfirm = () => {
        if (!booking || !user) return;

        const newBooking = {
            ...booking,
            id: Date.now(),
            userId: user.id,
            bookedAt: new Date().toISOString()
        };

        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        bookings.push(newBooking);
        localStorage.setItem('bookings', JSON.stringify(bookings));
        localStorage.removeItem('pendingBooking');

        navigate('/success');
    };

    const handleClose = () => {
        navigate(-1);
    };

    if (!booking) return null;

    return (
        <div className="booking-modal-overlay" onClick={handleClose}>
            <div className="booking-modal" onClick={e => e.stopPropagation()}>
                <button className="booking-modal-close" onClick={handleClose}>✕</button>

                <div className="booking-modal-header">
                    <img
                        src={booking.movieImage}
                        alt={booking.movieTitle}
                        className="booking-modal-poster"
                    />
                    <div className="booking-modal-info">
                        <h3>{booking.movieTitle}</h3>
                        <p>Booking Summary</p>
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
                        <span className="booking-modal-value">{booking.cinemaName}</span>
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
                        <span className="booking-modal-value">{booking.cinemaLocation}, {booking.city}</span>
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
                    <span>Total Amount</span>
                    <span className="booking-modal-total-amount">₹{booking.amount}</span>
                </div>

                <div className="booking-modal-footer">
                    <button
                        className="btn btn-primary"
                        onClick={handleConfirm}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20,6 9,17 4,12"></polyline>
                        </svg>
                        Confirm & Pay ₹{booking.amount}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Summary;
