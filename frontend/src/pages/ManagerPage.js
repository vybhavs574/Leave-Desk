import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const ManagerPage = () => {
  const [pendingLeaves, setPendingLeaves] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch pending leave requests when the component mounts
  useEffect(() => {
    const fetchPendingLeaves = async () => {
      try {
        const { data } = await api.get('/manager/pending-leaves');
        setPendingLeaves(data);
      } catch (err) {
        setError('Failed to fetch pending leave requests.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPendingLeaves();
  }, []);

  const handleUpdateRequest = async (leaveId, status) => {
    try {
        // Find the leave request in the current state
        const originalLeave = pendingLeaves.find(leave => leave._id === leaveId);

        // Optimistically update the UI by removing the leave from the list
        setPendingLeaves(currentLeaves => currentLeaves.filter(leave => leave._id !== leaveId));

        // Make the API call
        await api.put(`/manager/leaves/${leaveId}`, { status });

    } catch (err) {
        setError(`Failed to ${status.toLowerCase()} leave. Please try again.`);
        // If the API call fails, revert the UI change (optional, but good practice)
        // This part can be more complex, for now we'll just show an error.
        console.error(err);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <header className="dashboard-header">
          <h1>Manager Dashboard</h1>
          <p>Review and process pending leave requests.</p>
        </header>

        <section className="card">
          <h2 className="card-title">Pending Requests</h2>
          {loading && <p>Loading requests...</p>}
          {error && <div className="error-message">{error}</div>}
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Leave Type</th>
                  <th>Dates</th>
                  <th>Reason</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {!loading && pendingLeaves.length > 0 ? (
                  pendingLeaves.map(leave => (
                    <tr key={leave._id}>
                      <td>{leave.user ? leave.user.name : 'N/A'}</td>
                      <td>{leave.leaveType}</td>
                      <td>{new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}</td>
                      <td>{leave.reason}</td>
                      <td>
                        <div className="action-buttons">
                            <button 
                                onClick={() => handleUpdateRequest(leave._id, 'Approved')}
                                className="action-button approve"
                            >
                                Approve
                            </button>
                            <button 
                                onClick={() => handleUpdateRequest(leave._id, 'Rejected')}
                                className="action-button reject"
                            >
                                Reject
                            </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  !loading && (
                    <tr>
                      <td colSpan="5">No pending requests.</td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ManagerPage;
