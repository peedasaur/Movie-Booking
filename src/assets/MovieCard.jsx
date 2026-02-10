import { Link } from 'react-router-dom';

const MovieCard = ({ movie, index }) => {
    return (
        <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="card movie-card" style={{ animationDelay: `${index * 0.08}s` }}>
                <div className="card-img-wrapper">
                    <img src={movie.image} alt={movie.title} className="card-img" />
                    <div className="card-overlay">
                        <span className="view-details">View Details</span>
                    </div>
                </div>
                <div className="card-body">
                    <h3 className="movie-title">{movie.title}</h3>
                    <p className="movie-meta">{movie.year} | {movie.language}</p>
                    <span className="movie-rating">{movie.rating}</span>
                </div>
            </div>
        </Link>
    );
};

export default MovieCard;
