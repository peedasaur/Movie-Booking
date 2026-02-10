const Profile = ({ user }) => {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]')
        .filter(b => b.userId === user?.id)
        .reverse();

    if (!user) return <div className="container">Please login</div>;

    return (
        <div className="container page-container">
            <div className="profile-header">
                <div className="profile-avatar">{user.name.charAt(0).toUpperCase()}</div>
                <div className="profile-info">
                    <h2>{user.name}</h2>
                    <p>{user.email}</p>
                </div>
            </div>

            <h3 className="section-title">My Bookings</h3>
            {bookings.length > 0 ? (
                bookings.map((booking, index) => (
                    <div key={booking.id} className="booking-card" style={{ animationDelay: `${index * 0.1}s` }}>
                        <img src={booking.movieImage} alt={booking.movieTitle} />
                        <div className="booking-details">
                            <h4>{booking.movieTitle}</h4>
                            <p>{booking.cinemaName}, {booking.city}</p>
                            <p>{booking.date} | {booking.time}</p>
                            <p>Seats: {booking.seats.join(', ')}</p>
                        </div>
                        <div className="booking-amount">₹{booking.amount}</div>
                    </div>
                ))
            ) : (
                <p style={{ color: 'var(--text-gray)' }}>No bookings yet. Start by booking a movie!</p>
            )}
        </div>
    );
};

export default Profile;
