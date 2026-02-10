import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Register = ({ onLogin }) => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        if (users.find(u => u.email === form.email)) {
            setError('Email already registered!');
            return;
        }

        const newUser = { ...form, id: Date.now() };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        onLogin(newUser);
        navigate('/');
    };

    return (
        <div className="auth-container">
            <h2>Create Account</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                        className="form-control"
                        placeholder="Enter your name"
                        required
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                        className="form-control"
                        type="email"
                        placeholder="your@email.com"
                        required
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input
                        className="form-control"
                        type="password"
                        placeholder="Create a password"
                        required
                        value={form.password}
                        onChange={e => setForm({ ...form, password: e.target.value })}
                    />
                </div>
                {error && <p style={{ color: '#ff6b6b', marginBottom: '16px' }}>{error}</p>}
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Create Account
                </button>
            </form>
            <p className="auth-footer">
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    );
};

export default Register;
