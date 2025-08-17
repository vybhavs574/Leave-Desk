import React, { useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { Link } from 'react-router-dom'; // Import Link for navigation

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });
      
      const { token } = response.data;
      localStorage.setItem('token', token);

      const decodedToken = jwtDecode(token);
      const userRole = decodedToken.role;

      if (userRole === 'Admin') {
        window.location.href = '/admin';
      } else if (userRole === 'Manager') {
        window.location.href = '/manager';
      } else {
        window.location.href = '/dashboard';
      }

    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred during login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        <div className="login-header">
          {/* Using "The Leave Desk" as the main, styled title */}
          <h2 className="login-title" style={{ marginTop: 0, fontSize: '2.5rem', color: '#2563eb' }}>
            The Leave Desk
          </h2>
          <p className="login-subtitle">
            Sign in to manage your time off
          </p>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-input-group">
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="form-input"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="form-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <div className="error-message">
              <span>{error}</span>
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="submit-button"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
        </form>
        {/* Link to the registration page */}
        <p className="form-footer-text">
          Don't have an account? <Link to="/register" className="form-link">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
