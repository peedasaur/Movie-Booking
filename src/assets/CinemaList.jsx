import { useParams, Link } from 'react-router-dom';
import { MOVIES_DATA, CINEMAS_DATA } from './data';
import BackButton from './BackButton';

const CinemaList = () => {
    const { movieId, city } = useParams();
    const movie = MOVIES_DATA.find(m => m.id === parseInt(movieId));
    const cinemas = CINEMAS_DATA.filter(c => c.city === city);

    if (!movie) return <div className="container">Movie not found</div>;

    return (
        <div className="container page-container">
            <BackButton />
            <h2 className="section-title">Select Cinema</h2>
            <p style={{ color: 'var(--text-gray)', marginBottom: '24px' }}>
                {movie.title} in {city}
            </p>

            {cinemas.length > 0 ? (
                cinemas.map((cinema, index) => (
                    <Link
                        key={cinema.id}
                        to={`/shows/${movieId}/${cinema.id}`}
                        style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                        <div className="cinema-card" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="cinema-info">
                                <h3 className="cinema-name">{cinema.name}</h3>
                                <p className="cinema-location">{cinema.location}</p>
                            </div>
                            <div className="cinema-arrow">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M9 18l6-6-6-6" />
                                </svg>
                            </div>
                        </div>
                    </Link>
                ))
            ) : (
                <p style={{ color: 'var(--text-gray)' }}>No cinemas available in {city}.</p>
            )}
        </div>
    );
};

export default CinemaList;
