import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOVIES_DATA, CINEMAS_DATA, SEAT_ROWS, SEATS_PER_ROW, REGULAR_PRICE, PREMIUM_PRICE, isSeatBooked } from './data';
import BackButton from './BackButton';

const SeatSelection = () => {
    const { movieId, cinemaId, date, time } = useParams();
    const navigate = useNavigate();
    const movie = MOVIES_DATA.find(m => m.id === parseInt(movieId));
    const cinema = CINEMAS_DATA.find(c => c.id === parseInt(cinemaId));

    const decodedDate = decodeURIComponent(date);
    const decodedTime = decodeURIComponent(time);

    const [selectedSeats, setSelectedSeats] = useState([]);

    if (!movie || !cinema) return <div className="container">Invalid selection</div>;

    const toggleSeat = (seatId, isBooked) => {
        if (isBooked) return;
        setSelectedSeats(prev =>
            prev.includes(seatId)
                ? prev.filter(s => s !== seatId)
                : [...prev, seatId]
        );
    };

    const calculateTotal = () => {
        let total = 0;
        selectedSeats.forEach(seat => {
            const row = seat.charAt(0);
            if (['A', 'B', 'C', 'D'].includes(row)) {
                total += REGULAR_PRICE;
            } else {
                total += PREMIUM_PRICE;
            }
        });
        return total;
    };

    const handleProceed = () => {
        if (selectedSeats.length === 0) {
            alert('Please select at least one seat');
            return;
        }
        const bookingData = {
            movieId: movie.id,
            movieTitle: movie.title,
            movieImage: movie.image,
            cinemaId: cinema.id,
            cinemaName: cinema.name,
            cinemaLocation: cinema.location,
            city: cinema.city,
            date: decodedDate,
            time: decodedTime,
            seats: selectedSeats.sort(),
            amount: calculateTotal()
        };
        localStorage.setItem('pendingBooking', JSON.stringify(bookingData));
        navigate('/summary');
    };

    return (
        <div className="container page-container">
            <BackButton />
            <h2 className="text-center section-title">Select Seats</h2>
            <p className="text-center" style={{ color: 'var(--text-gray)', marginBottom: '30px' }}>
                {movie.title} | {cinema.name} | {decodedTime}
            </p>

            <div className="seat-container">
                <div className="screen"></div>

                {SEAT_ROWS.map((row, rowIndex) => (
                    <div key={row} className="seat-row" style={{ animationDelay: `${rowIndex * 0.05}s` }}>
                        <div className="row-label">{row}</div>
                        {[...Array(SEATS_PER_ROW)].map((_, i) => {
                            const seatId = `${row}${i + 1}`;
                            const isBooked = isSeatBooked(movie.id, cinema.id, decodedDate, decodedTime, seatId);
                            const isSelected = selectedSeats.includes(seatId);
                            const isPremium = ['E', 'F', 'G', 'H'].includes(row);

                            return (
                                <div
                                    key={seatId}
                                    className={`seat ${isPremium ? 'premium' : 'regular'} ${isSelected ? 'selected' : ''} ${isBooked ? 'booked' : ''}`}
                                    onClick={() => toggleSeat(seatId, isBooked)}
                                >
                                </div>
                            );
                        })}
                        <div className="row-label">{row}</div>
                    </div>
                ))}

                <div className="seat-legend">
                    <div className="legend-item">
                        <div className="legend-box" style={{ background: '#3d5a80' }}></div>
                        <span>Regular (₹{REGULAR_PRICE})</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-box" style={{ background: '#9d4edd' }}></div>
                        <span>Premium (₹{PREMIUM_PRICE})</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-box" style={{ background: '#46d369' }}></div>
                        <span>Selected</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-box" style={{ background: '#2a2a2a' }}></div>
                        <span>Booked</span>
                    </div>
                </div>
            </div>

            {selectedSeats.length > 0 && (
                <div className="booking-summary-bar">
                    <div>
                        <strong>{selectedSeats.length}</strong> seat(s) selected
                        <span style={{ marginLeft: '16px' }}>Total: <strong>₹{calculateTotal()}</strong></span>
                    </div>
                    <button className="btn btn-primary" onClick={handleProceed}>
                        Proceed to Payment
                    </button>
                </div>
            )}
        </div>
    );
};

export default SeatSelection;
