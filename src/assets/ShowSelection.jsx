import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOVIES_DATA, CINEMAS_DATA, getNextDays } from './data';
import BackButton from './BackButton';

const ShowSelection = () => {
    const { movieId, cinemaId } = useParams();
    const navigate = useNavigate();
    const movie = MOVIES_DATA.find(m => m.id === parseInt(movieId));
    const cinema = CINEMAS_DATA.find(c => c.id === parseInt(cinemaId));

    const days = getNextDays();
    const [selectedDate, setSelectedDate] = useState(days[0].full);
    const [selectedTime, setSelectedTime] = useState('');
    const [showType, setShowType] = useState('morning');

    const morningShows = ['10:00 AM', '01:30 PM'];
    const eveningShows = ['04:00 PM', '07:00 PM', '10:30 PM'];
    const currentShows = showType === 'morning' ? morningShows : eveningShows;

    if (!movie || !cinema) return <div className="container">Invalid selection</div>;

    const handleProceed = () => {
        if (!selectedTime) {
            alert('Please select a show time');
            return;
        }
        navigate(`/booking/${movieId}/${cinemaId}/${encodeURIComponent(selectedDate)}/${encodeURIComponent(selectedTime)}`);
    };

    return (
        <div className="container page-container" style={{ maxWidth: '700px' }}>
            <BackButton />
            <h2 className="section-title">Select Date and Time</h2>
            <p style={{ color: 'var(--text-gray)', marginBottom: '24px' }}>
                {movie.title} at {cinema.name}
            </p>

            <div className="date-picker">
                {days.map((d, index) => (
                    <div
                        key={d.full}
                        className={`date-btn ${selectedDate === d.full ? 'active' : ''}`}
                        onClick={() => { setSelectedDate(d.full); setSelectedTime(''); }}
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className="day">{d.day}</div>
                        <div className="date">{d.date}</div>
                    </div>
                ))}
            </div>

            <h3 className="section-title" style={{ marginTop: '32px' }}>Choose Show Type</h3>
            <div className="show-type-tabs">
                <button
                    className={`show-type-tab ${showType === 'morning' ? 'active' : ''}`}
                    onClick={() => { setShowType('morning'); setSelectedTime(''); }}
                >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="5" />
                        <line x1="12" y1="1" x2="12" y2="3" />
                        <line x1="12" y1="21" x2="12" y2="23" />
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                        <line x1="1" y1="12" x2="3" y2="12" />
                        <line x1="21" y1="12" x2="23" y2="12" />
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                    </svg>
                    Morning Shows
                </button>
                <button
                    className={`show-type-tab ${showType === 'evening' ? 'active' : ''}`}
                    onClick={() => { setShowType('evening'); setSelectedTime(''); }}
                >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                    Evening Shows
                </button>
            </div>

            <h3 className="section-title" style={{ marginTop: '28px' }}>
                {showType === 'morning' ? 'Morning' : 'Evening'} Show Times
            </h3>
            <div className="time-slots">
                {currentShows.map((time, index) => (
                    <div
                        key={time}
                        className={`time-slot ${selectedTime === time ? 'active' : ''}`}
                        onClick={() => setSelectedTime(time)}
                        style={{ animationDelay: `${index * 0.08}s` }}
                    >
                        {time}
                    </div>
                ))}
            </div>

            <button
                className="btn btn-primary btn-glow"
                style={{ marginTop: '40px', width: '100%' }}
                onClick={handleProceed}
                disabled={!selectedTime}
            >
                Proceed to Booking
            </button>
        </div>
    );
};

export default ShowSelection;
