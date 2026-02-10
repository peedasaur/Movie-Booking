import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOVIES_DATA } from './data';

const HeroGallery = () => {
    const navigate = useNavigate();
    const heroMovies = MOVIES_DATA.filter(m => m.heroFeatured);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const goToSlide = useCallback((index) => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex(index);
        setTimeout(() => setIsTransitioning(false), 600);
    }, [isTransitioning]);

    const nextSlide = useCallback(() => {
        goToSlide((currentIndex + 1) % heroMovies.length);
    }, [currentIndex, heroMovies.length, goToSlide]);

    const prevSlide = useCallback(() => {
        goToSlide((currentIndex - 1 + heroMovies.length) % heroMovies.length);
    }, [currentIndex, heroMovies.length, goToSlide]);

    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, [nextSlide]);

    const currentMovie = heroMovies[currentIndex];

    return (
        <div className="hero-gallery">
            {heroMovies.map((movie, index) => (
                <div
                    key={movie.id}
                    className={`hero-slide ${index === currentIndex ? 'active' : ''}`}
                >
                    <div className="hero-backdrop-color" />
                    <div className="hero-poster-bg">
                        <img src={movie.image} alt="" className="hero-poster-image" />
                    </div>
                    <div className="hero-gradient" />
                </div>
            ))}

            <div className="hero-inner">
                <div className="hero-content">
                    <div className="hero-badge">{currentMovie.genre}</div>
                    <h1 className="hero-title">{currentMovie.title}</h1>
                    <div className="hero-meta">
                        <span className="hero-rating">★ {currentMovie.rating}</span>
                        <span className="hero-divider">•</span>
                        <span>{currentMovie.year}</span>
                        <span className="hero-divider">•</span>
                        <span>{currentMovie.duration}</span>
                        <span className="hero-divider">•</span>
                        <span>{currentMovie.language}</span>
                    </div>
                    <p className="hero-description">{currentMovie.description}</p>
                    <div className="hero-actions">
                        <button
                            className="btn btn-primary hero-btn"
                            onClick={() => navigate(`/movie/${currentMovie.id}`)}
                        >
                            <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M6.79 5.093A.5.5 0 0 0 6 5.5v5a.5.5 0 0 0 .79.407l3.5-2.5a.5.5 0 0 0 0-.814l-3.5-2.5z" />
                                <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm15 0a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4z" />
                            </svg>
                            Book Now
                        </button>
                        <button
                            className="btn btn-secondary hero-btn"
                            onClick={() => navigate(`/movie/${currentMovie.id}`)}
                        >
                            <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                                <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533L8.93 6.588zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
                            </svg>
                            Details
                        </button>
                    </div>
                </div>

                <div className="hero-featured-poster" onClick={() => navigate(`/movie/${currentMovie.id}`)}>
                    <img src={currentMovie.image} alt={currentMovie.title} />
                    <div className="hero-featured-glow" />
                </div>
            </div>

            <button className="hero-arrow hero-arrow-left" onClick={prevSlide} aria-label="Previous slide">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z" />
                </svg>
            </button>
            <button className="hero-arrow hero-arrow-right" onClick={nextSlide} aria-label="Next slide">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z" />
                </svg>
            </button>

            <div className="hero-dots">
                {heroMovies.map((_, index) => (
                    <button
                        key={index}
                        className={`hero-dot ${index === currentIndex ? 'active' : ''}`}
                        onClick={() => goToSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroGallery;
