import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOVIES_DATA } from './data';

const MovieDetails = ({ user }) => {
    const { movieId } = useParams();
    const navigate = useNavigate();
    const movie = MOVIES_DATA.find(m => m.id === parseInt(movieId));
    const [selectedCity, setSelectedCity] = useState('');

    if (!movie) return <div className="container">Movie not found</div>;

    const handleBook = () => {
        if (!user) {
            alert('Please login to book tickets');
            navigate('/login');
            return;
        }
        if (!selectedCity) {
            alert('Please select a city');
            return;
        }
        navigate(`/cinemas/${movie.id}/${selectedCity}`);
    };

    return (
        <div className="container">
            <div className="movie-hero">
                <img src={movie.image} alt={movie.title} />
                <div className="movie-hero-info">
                    <h1>{movie.title}</h1>
                    <div className="movie-stats">
                        <span className="movie-stat">{movie.rating} Rating</span>
                        <span className="movie-stat">{movie.year}</span>
                        <span className="movie-stat">{movie.duration}</span>
                        <span className="movie-stat">{movie.genre}</span>
                        <span className="movie-stat">{movie.language}</span>
                    </div>
                    <p className="movie-description">{movie.description}</p>

                    <div style={{ marginBottom: '20px' }}>
                        <label className="form-label">Select City</label>
                        <select
                            className="form-control"
                            style={{ maxWidth: '300px' }}
                            value={selectedCity}
                            onChange={e => setSelectedCity(e.target.value)}
                        >
                            <option value="">Choose a city...</option>
                            {movie.cities.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    <button className="btn btn-primary" onClick={handleBook}>
                        Book Tickets
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
