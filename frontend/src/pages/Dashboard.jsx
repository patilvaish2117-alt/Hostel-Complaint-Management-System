import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import {
  CheckCircleIcon,
  ClipboardIcon,
  ClockIcon,
  PlusIcon,
  SparklesIcon,
} from '../components/Icons';

export default function Dashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await api.get('/complaints');
        setComplaints(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to load complaint statistics.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === 'Pending').length;
  const inProgress = complaints.filter((c) => c.status === 'In Progress').length;
  const resolved = complaints.filter((c) => c.status === 'Resolved').length;

  const recentComplaints = complaints.slice(0, 5);

  const getStatusClass = (status) => {
    if (status === 'Resolved') return 'badge badge-resolved';
    if (status === 'In Progress') return 'badge badge-progress';
    return 'badge badge-pending';
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>Student Dashboard</h2>
          <p className="page-subtitle">Overview of your hostel complaints and statuses</p>
        </div>
        <Link to="/submit-complaint" className="btn btn-primary">
          <PlusIcon size={16} />
          <span>New Complaint</span>
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="loading-box">
          <div className="spinner" />
          <span>Loading dashboard...</span>
        </div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-info">
                <div className="stat-label">Total Complaints</div>
                <div className="stat-value">{total}</div>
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
              <h3>Recent Complaints</h3>
              <Link to="/my-complaints" className="text-link">
                View All
              </Link>
            </div>

            {recentComplaints.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">
                  <ClipboardIcon size={24} />
                </div>
                <p>You have not submitted any complaints yet.</p>
                <Link to="/submit-complaint" className="btn btn-primary">
                  <PlusIcon size={16} />
                  <span>Submit Your First Complaint</span>
                </Link>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Room</th>
                      <th>Status</th>
                      <th>Submitted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentComplaints.map((complaint) => (
                      <tr key={complaint._id}>
                        <td className="font-medium">{complaint.title}</td>
                        <td>{complaint.category}</td>
                        <td>{complaint.roomNumber}</td>
                        <td>
                          <span className={getStatusClass(complaint.status)}>
                            {complaint.status || 'Pending'}
                          </span>
                        </td>
                        <td>
                          {complaint.createdAt
                            ? new Date(complaint.createdAt).toLocaleDateString()
                            : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
