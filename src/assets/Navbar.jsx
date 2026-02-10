import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
    const location = useLocation();
    const isHome = location.pathname === '/' || location.pathname === '';

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <div className="nav-left">
                    <Link to="/" className="logo">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="logo-icon">
                            <rect x="2" y="2" width="20" height="20" rx="3" ry="3"></rect>
                            <line x1="7" y1="2" x2="7" y2="22"></line>
                            <line x1="17" y1="2" x2="17" y2="22"></line>
                            <line x1="2" y1="12" x2="22" y2="12"></line>
                            <line x1="2" y1="7" x2="7" y2="7"></line>
                            <line x1="2" y1="17" x2="7" y2="17"></line>
                            <line x1="17" y1="7" x2="22" y2="7"></line>
                            <line x1="17" y1="17" x2="22" y2="17"></line>
                        </svg>
                        <span className="logo-cine">Cine</span><span className="logo-book">Book</span>
                    </Link>
                    <div className="nav-menu">
                        <Link to="/" className={`nav-menu-link ${isHome ? 'active' : ''}`}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                            </svg>
                            Home
                        </Link>
                        <Link to="/" className="nav-menu-link">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polygon points="23 7 16 12 23 17 23 7"></polygon>
                                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                            </svg>
                            Movies
                        </Link>
                        {user && (
                            <Link to="/profile" className={`nav-menu-link ${location.pathname === '/profile' ? 'active' : ''}`}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                                My Bookings
                            </Link>
                        )}
                    </div>
                </div>
                <div className="nav-links">
                    {user ? (
                        <>
                            <Link to="/profile" className="nav-user-pill">
                                <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                                <span className="nav-username">{user.name}</span>
                            </Link>
                            <button className="nav-logout-btn" onClick={onLogout}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                    <polyline points="16 17 21 12 16 7"></polyline>
                                    <line x1="21" y1="12" x2="9" y2="12"></line>
                                </svg>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-menu-link">Login</Link>
                            <Link to="/register" className="btn btn-primary nav-signup-btn">Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
