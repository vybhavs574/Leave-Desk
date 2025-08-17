import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const DashboardPage = () => {
  const [leaveType, setLeaveType] = useState('Sick');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  
  const [leaveHistory, setLeaveHistory] = useState([]);
  // We will now fetch balances from the API
  const [leaveBalances, setLeaveBalances] = useState(null); 

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // useEffect now fetches both history and balances
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch both sets of data in parallel
        const [historyRes, balancesRes] = await Promise.all([
            api.get('/leaves/history'),
            api.get('/leaves/balances')
        ]);
        setLeaveHistory(historyRes.data);
        setLeaveBalances(balancesRes.data);
      } catch (err) {
        setError('Could not fetch dashboard data.');
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const response = await api.post('/leaves/apply', {
        leaveType,
        startDate,
        endDate,
        reason,
      });
      setLeaveHistory([response.data, ...leaveHistory]);
      setSuccess('Leave applied for successfully!');
      setLeaveType('Sick');
      setStartDate('');
      setEndDate('');
      setReason('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to apply for leave.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <header className="dashboard-header">
          <h1>Employee Dashboard</h1>
        </header>

        <section className="card">
            <h2 className="card-title">Leave Balances</h2>
            <div className="balances-grid">
                {/* Display real data or loading message */}
                {leaveBalances ? (
                    <>
                        <div>Sick Leave: <strong>{leaveBalances.sick}</strong></div>
                        <div>Casual Leave: <strong>{leaveBalances.casual}</strong></div>
                        <div>Vacation: <strong>{leaveBalances.vacation}</strong></div>
                    </>
                ) : (
                    <p>Loading balances...</p>
                )}
            </div>
        </section>

        <section className="card">
          <h2 className="card-title">Apply for Leave</h2>
          {/* The form remains the same... */}
          <form onSubmit={handleSubmit} className="leave-form">
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="leaveType">Leave Type</label>
                    <select id="leaveType" value={leaveType} onChange={(e) => setLeaveType(e.target.value)}>
                        <option>Sick</option>
                        <option>Casual</option>
                        <option>Vacation</option>
                        <option>Academic</option>
                        <option>WFH</option>
                        <option>Comp Off</option>
                    </select>
                </div>
            </div>
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="startDate">Start Date</label>
                    <input type="date" id="startDate" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label htmlFor="endDate">End Date</label>
                    <input type="date" id="endDate" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
                </div>
            </div>
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="reason">Reason</label>
                    <textarea id="reason" value={reason} onChange={(e) => setReason(e.target.value)} required></textarea>
                </div>
            </div>
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </section>

        <section className="card">
            <h2 className="card-title">Leave History</h2>
            {/* The table remains the same... */}
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Type</th>
                            <th>Dates</th>
                            <th>Reason</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaveHistory.length > 0 ? (
                            leaveHistory.map(leave => (
                                <tr key={leave._id}>
                                    <td>{leave.leaveType}</td>
                                    <td>{new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}</td>
                                    <td>{leave.reason}</td>
                                    <td><span className={`status-badge status-${leave.status.toLowerCase()}`}>{leave.status}</span></td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4">No leave history found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
      </div>
    </div>
  );
};

export default DashboardPage;
