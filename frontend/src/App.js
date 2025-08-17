import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage'; // Import the new Register page
import DashboardPage from './pages/DashboardPage';
import ManagerPage from './pages/ManagerPage';
import AdminPage from './pages/AdminPage';

// Helper to get user data from token
const getUser = () => {
  const token = localStorage.getItem('token');
  if (token) {
    try {
      return jwtDecode(token);
    } catch (error) {
      localStorage.removeItem('token');
      return null;
    }
  }
  return null;
};

// Protects routes for any logged-in user
const PrivateRoute = ({ children }) => {
  const user = getUser();
  return user ? children : <Navigate to="/login" />;
};

// Protects routes for Managers/Admins
const ManagerRoute = ({ children }) => {
  const user = getUser();
  if (!user) return <Navigate to="/login" />;
  return user.role === 'Manager' || user.role === 'Admin' ? children : <Navigate to="/dashboard" />;
};

// Protects routes for Admins only
const AdminRoute = ({ children }) => {
    const user = getUser();
    if (!user) return <Navigate to="/login" />;
    return user.role === 'Admin' ? children : <Navigate to="/dashboard" />;
};


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} /> {/* Add route for register page */}
          <Route path="/" element={<Navigate to="/login" />} />
          
          <Route 
            path="/dashboard" 
            element={ <PrivateRoute> <DashboardPage /> </PrivateRoute> } 
          />
          <Route
            path="/manager"
            element={ <ManagerRoute> <ManagerPage /> </ManagerRoute> }
          />
          <Route
            path="/admin"
            element={ <AdminRoute> <AdminPage /> </AdminRoute> }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
