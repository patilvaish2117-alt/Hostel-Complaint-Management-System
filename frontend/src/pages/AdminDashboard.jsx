import { useEffect, useState } from 'react';
import api from '../api/axios';
import {
  CheckCircleIcon,
  ClipboardIcon,
  ClockIcon,
  RefreshIcon,
  SparklesIcon,
} from '../components/Icons';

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
        prev.map((item) => (item._id === id ? response.data : item))
      );

      setMessage('Complaint status updated successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const pending = complaints.filter((c) => c.status === 'Pending').length;
  const inProgress = complaints.filter((c) => c.status === 'In Progress').length;
  const resolved = complaints.filter((c) => c.status === 'Resolved').length;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>Admin Dashboard</h2>
          <p className="page-subtitle">
            Manage and monitor all hostel complaints.
          </p>
        </div>
        <button className="btn btn-secondary" onClick={fetchComplaints} disabled={loading}>
          <RefreshIcon size={16} />
          <span>Refresh</span>
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-info">
            <div className="stat-label">Total Complaints</div>
            <div className="stat-value">{complaints.length}</div>
          </div>
          <div className="stat-icon">
            <ClipboardIcon size={22} />
          </div>
        </div>

        <div className="stat-card stat-pending">
          <div className="stat-info">
            <div className="stat-label">Pending</div>
            <div className="stat-value">{pending}</div>
          </div>
          <div className="stat-icon">
            <ClockIcon size={22} />
          </div>
        </div>

        <div className="stat-card stat-progress">
          <div className="stat-info">
            <div className="stat-label">In Progress</div>
            <div className="stat-value">{inProgress}</div>
          </div>
          <div className="stat-icon">
            <SparklesIcon size={22} />
          </div>
        </div>

        <div className="stat-card stat-resolved">
          <div className="stat-info">
            <div className="stat-label">Resolved</div>
            <div className="stat-value">{resolved}</div>
          </div>
          <div className="stat-icon">
            <CheckCircleIcon size={22} />
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>All Student Complaints</h3>
        </div>

        {loading ? (
          <div className="loading-box">
            <div className="spinner" />
            <span>Loading complaints...</span>
          </div>
        ) : complaints.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <ClipboardIcon size={24} />
            </div>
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
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {complaint.student?.email || ''}
                      </span>
                    </td>
                    <td>
                      <strong>{complaint.title}</strong>
                      <br />
                      <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                        {complaint.description}
                      </span>
                    </td>
                    <td>
                      <span className="complaint-category">{complaint.category}</span>
                    </td>
                    <td className="font-medium">{complaint.roomNumber}</td>
                    <td>
                      {complaint.createdAt
                        ? new Date(complaint.createdAt).toLocaleDateString()
                        : '-'}
                    </td>
                    <td>
                      <select
                        className="status-select"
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
