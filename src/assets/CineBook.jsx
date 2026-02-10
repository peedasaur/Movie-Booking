import { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import './CineBook.css';
import Navbar from './Navbar';
import Dashboard from './Dashboard';
import Register from './Register';
import Login from './Login';
import MovieDetails from './MovieDetails';
import CinemaList from './CinemaList';
import ShowSelection from './ShowSelection';
import BookingSummary from './BookingSummary';
import SeatSelection from './SeatSelection';
import Summary from './Summary';
import Success from './Success';
import Profile from './Profile';

const CineBook = () => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem('currentUser');
        if (saved) {
            setUser(JSON.parse(saved));
        }
    }, []);

    const handleLogin = (userData) => {
        setUser(userData);
    };

    const handleLogout = () => {
        localStorage.removeItem('currentUser');
        setUser(null);
    };

    return (
        <HashRouter>
            <Navbar user={user} onLogout={handleLogout} />
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/register" element={<Register onLogin={handleLogin} />} />
                <Route path="/login" element={<Login onLogin={handleLogin} />} />
                <Route path="/movie/:movieId" element={<MovieDetails user={user} />} />
                <Route path="/cinemas/:movieId/:city" element={<CinemaList />} />
                <Route path="/shows/:movieId/:cinemaId" element={<ShowSelection />} />
                <Route path="/booking/:movieId/:cinemaId/:date/:time" element={<BookingSummary user={user} />} />
                <Route path="/seats/:movieId/:cinemaId/:date/:time" element={<SeatSelection />} />
                <Route path="/summary" element={<Summary user={user} />} />
                <Route path="/success" element={<Success />} />
                <Route path="/profile" element={<Profile user={user} />} />
            </Routes>
        </HashRouter>
    );
};

export default CineBook;
