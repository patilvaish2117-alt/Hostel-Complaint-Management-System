
import { useEffect, useState } from 'react';
import api from '../api/axios';

const STATUSES = ['Pending', 'In Progress', 'Resolved'];

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get('/complaints');
      setComplaints(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load complaints.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleStatusChange = async (id, status) => {
    setUpdatingId(id);
    setError('');
    setMessage('');

    try {
      const response = await api.patch(`/complaints/${id}/status`, { status });

      setComplaints((prev) =>
        prev.map((item) => item._id === id ? response.data : item)
      );

      setMessage('Complaint status updated successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const pending = complaints.filter(c => c.status === 'Pending').length;
  const inProgress = complaints.filter(c => c.status === 'In Progress').length;
  const resolved = complaints.filter(c => c.status === 'Resolved').length;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>Admin Dashboard</h2>
          <p className="page-subtitle">
            Manage and monitor all hostel complaints.
          </p>
        </div>
        <button className="btn btn-secondary" onClick={fetchComplaints}>
          Refresh
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="stats-grid">
        <div className="card stat-card">
          <h3>Total Complaints</h3>
          <p>{complaints.length}</p>
        </div>
        <div className="card stat-card">
          <h3>Pending</h3>
          <p>{pending}</p>
        </div>
        <div className="card stat-card">
          <h3>In Progress</h3>
          <p>{inProgress}</p>
        </div>
        <div className="card stat-card">
          <h3>Resolved</h3>
          <p>{resolved}</p>
        </div>
      </div>

      <div className="card">
        <h3>All Student Complaints</h3>

        {loading ? (
          <div className="loading-box">Loading complaints...</div>
        ) : complaints.length === 0 ? (
          <div className="empty-state">
            <p>No complaints have been submitted yet.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="complaints-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Complaint</th>
                  <th>Category</th>
                  <th>Room</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((complaint) => (
                  <tr key={complaint._id}>
                    <td>
                      <strong>{complaint.student?.name || 'Unknown'}</strong>
                      <br />
                      {complaint.student?.email || ''}
                    </td>
                    <td>
                      <strong>{complaint.title}</strong>
                      <br />
                      {complaint.description}
                    </td>
                    <td>{complaint.category}</td>
                    <td>{complaint.roomNumber}</td>
                    <td>
                      {complaint.createdAt
                        ? new Date(complaint.createdAt).toLocaleDateString()
                        : '-'}
                    </td>
                    <td>
                      <select
                        value={complaint.status || 'Pending'}
                        onChange={(e) =>
                          handleStatusChange(complaint._id, e.target.value)
                        }
                        disabled={updatingId === complaint._id}
                      >
                        {STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
