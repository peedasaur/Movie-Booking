import { useState, useMemo } from 'react';
import { MOVIES_DATA } from './data';
import MovieCard from './MovieCard';
import HeroGallery from './HeroGallery';

const Dashboard = () => {
    const [search, setSearch] = useState('');
    const [city, setCity] = useState('');

    const allCities = useMemo(() => [...new Set(MOVIES_DATA.flatMap(m => m.cities))].sort(), []);

    const filteredMovies = useMemo(() => {
        return MOVIES_DATA.filter(movie => {
            const matchSearch = movie.title.toLowerCase().includes(search.toLowerCase());
            const matchCity = city ? movie.cities.includes(city) : true;
            return matchSearch && matchCity;
        });
    }, [search, city]);

    return (
        <div className="dashboard-wrapper">
            <HeroGallery />
            <div className="container">
                <div className="filter-bar">
                    <div className="form-group" style={{ flex: 2 }}>
                        <input
                            className="form-control"
                            placeholder="Search movies..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <select className="form-control" value={city} onChange={e => setCity(e.target.value)}>
                            <option value="">All Cities</option>
                            {allCities.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                </div>

                {filteredMovies.length > 0 ? (
                    <div className="movie-grid">
                        {filteredMovies.map((movie, index) => <MovieCard key={movie.id} movie={movie} index={index} />)}
                    </div>
                ) : (
                    <p className="text-center" style={{ marginTop: '50px', color: 'var(--text-gray)' }}>
                        No movies found. Try adjusting your filters.
                    </p>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
