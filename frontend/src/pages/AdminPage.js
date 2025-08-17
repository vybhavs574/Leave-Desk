import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const AdminPage = () => {
  // State for data
  const [users, setUsers] = useState([]);
  const [holidays, setHolidays] = useState([]);

  // State for the holiday form
  const [holidayName, setHolidayName] = useState('');
  const [holidayDate, setHolidayDate] = useState('');

  // State for UI feedback
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch initial data (users and holidays)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, holidaysRes] = await Promise.all([
          api.get('/admin/users'),
          api.get('/admin/holidays'),
        ]);
        setUsers(usersRes.data);
        setHolidays(holidaysRes.data);
      } catch (err) {
        setError('Failed to fetch admin data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAddHoliday = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const { data } = await api.post('/admin/holidays', {
        name: holidayName,
        date: holidayDate,
      });
      setHolidays([...holidays, data].sort((a,b) => new Date(a.date) - new Date(b.date)));
      setSuccess('Holiday added successfully!');
      setHolidayName('');
      setHolidayDate('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add holiday.');
    }
  };

  const handleDeleteHoliday = async (holidayId) => {
    if (window.confirm('Are you sure you want to delete this holiday?')) {
        try {
            await api.delete(`/admin/holidays/${holidayId}`);
            setHolidays(holidays.filter(h => h._id !== holidayId));
            setSuccess('Holiday deleted successfully!');
        } catch (err) {
            setError('Failed to delete holiday.');
        }
    }
  };

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <header className="dashboard-header">
          <h1>Admin Panel</h1>
        </header>

        {loading && <p>Loading admin data...</p>}
        {error && <div className="error-message" style={{ marginBottom: '2rem' }}>{error}</div>}
        
        <div className="admin-grid">
          {/* User Management Section */}
          <section className="card">
            <h2 className="card-title">User Management</h2>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Holiday Management Section */}
          <section className="card">
            <h2 className="card-title">Holiday Calendar</h2>
            <form onSubmit={handleAddHoliday} className="holiday-form">
              <div className="form-group">
                <label htmlFor="holidayName">Holiday Name</label>
                <input
                  type="text"
                  id="holidayName"
                  value={holidayName}
                  onChange={(e) => setHolidayName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="holidayDate">Date</label>
                <input
                  type="date"
                  id="holidayDate"
                  value={holidayDate}
                  onChange={(e) => setHolidayDate(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="submit-button">Add Holiday</button>
            </form>

            <h3 className="holiday-list-title">Upcoming Holidays</h3>
            <ul className="holiday-list">
                {holidays.length > 0 ? holidays.map(holiday => (
                    <li key={holiday._id}>
                        <span>{holiday.name} ({new Date(holiday.date).toLocaleDateString()})</span>
                        <button onClick={() => handleDeleteHoliday(holiday._id)} className="delete-button">×</button>
                    </li>
                )) : (
                    <li>No holidays scheduled.</li>
                )}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
