import React from 'react';

const Navbar = () => {
  const handleLogout = () => {
    // Clear user token and reload to go back to login page
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          {/* Using inline styles to create a styled brand name */}
          <span style={{ 
              fontWeight: 700, /* bold */
              fontSize: '1.25rem', 
              color: '#2563eb' /* A vibrant blue color */ 
            }}
          >
            LeaveFlow
          </span>
        </div>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
