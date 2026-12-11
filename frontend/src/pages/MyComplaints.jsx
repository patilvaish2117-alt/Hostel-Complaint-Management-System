import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import {
  ClipboardIcon,
  CloseIcon,
  EditIcon,
  PlusIcon,
  TrashIcon,
} from '../components/Icons';

const CATEGORIES = [
  'Electrical',
  'Plumbing',
  'Carpentry',
  'Cleaning',
  'Internet / Wi-Fi',
  'Mess / Food',
  'Security',
  'Other',
];

export default function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  // Edit modal state
  const [editingComplaint, setEditingComplaint] = useState(null);
  const [editForm, setEditForm] = useState({
    title: '',
    category: CATEGORIES[0],
    roomNumber: '',
    description: '',
  });
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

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

  const openEditModal = (complaint) => {
    setEditingComplaint(complaint);
    setEditForm({
      title: complaint.title || '',
      category: complaint.category || CATEGORIES[0],
      roomNumber: complaint.roomNumber || '',
      description: complaint.description || '',
    });
    setError('');
    setActionMessage('');
  };

  const closeEditModal = () => {
    setEditingComplaint(null);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingComplaint) return;

    setSaving(true);
    setError('');

    try {
      const response = await api.put(`/complaints/${editingComplaint._id}`, {
        title: editForm.title.trim(),
        category: editForm.category,
        roomNumber: editForm.roomNumber.trim(),
        description: editForm.description.trim(),
      });

      setComplaints((prev) =>
        prev.map((item) =>
          item._id === editingComplaint._id ? response.data : item
        )
      );
      setActionMessage('Complaint updated successfully.');
      closeEditModal();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update complaint.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this complaint?'
    );
    if (!confirmed) return;

    setDeletingId(id);
    setError('');
    setActionMessage('');

    try {
      await api.delete(`/complaints/${id}`);
      setComplaints((prev) => prev.filter((item) => item._id !== id));
      setActionMessage('Complaint deleted successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete complaint.');
    } finally {
      setDeletingId(null);
    }
  };

  const getStatusClass = (status) => {
    if (status === 'Resolved') return 'badge badge-resolved';
    if (status === 'In Progress') return 'badge badge-progress';
    return 'badge badge-pending';
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2>My Complaints</h2>
          <p className="page-subtitle">Track, edit, or delete your submitted complaints</p>
        </div>
        <Link to="/submit-complaint" className="btn btn-primary">
          <PlusIcon size={16} />
          <span>New Complaint</span>
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {actionMessage && <div className="alert alert-success">{actionMessage}</div>}

      {loading ? (
        <div className="loading-box">
          <div className="spinner" />
          <span>Loading complaints...</span>
        </div>
      ) : complaints.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-icon">
            <ClipboardIcon size={24} />
          </div>
          <p>No complaints found.</p>
          <Link to="/submit-complaint" className="btn btn-primary">
            <PlusIcon size={16} />
            <span>Submit a Complaint</span>
          </Link>
        </div>
      ) : (
        <div className="complaints-grid">
          {complaints.map((complaint) => (
            <div key={complaint._id} className="card complaint-card">
              <div className="complaint-card-top">
                <span className="complaint-category">{complaint.category}</span>
                <span className={getStatusClass(complaint.status)}>
                  {complaint.status || 'Pending'}
                </span>
              </div>

              <h3 className="complaint-title">{complaint.title}</h3>
              <p className="complaint-desc">{complaint.description}</p>

              <div className="complaint-meta">
                <span>Room: <strong>{complaint.roomNumber}</strong></span>
                <span>
                  {complaint.createdAt
                    ? new Date(complaint.createdAt).toLocaleDateString()
                    : ''}
                </span>
              </div>

              <div className="complaint-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => openEditModal(complaint)}
                >
                  <EditIcon size={14} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(complaint._id)}
                  disabled={deletingId === complaint._id}
                >
                  <TrashIcon size={14} />
                  <span>{deletingId === complaint._id ? 'Deleting...' : 'Delete'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingComplaint && (
        <div className="modal-backdrop" onClick={closeEditModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Edit Complaint</h3>
              <button
                type="button"
                className="modal-close"
                onClick={closeEditModal}
                aria-label="Close modal"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="complaint-form">
              <div className="form-group">
                <label htmlFor="edit-title">Title</label>
                <input
                  id="edit-title"
                  type="text"
                  value={editForm.title}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="edit-category">Category</label>
                  <select
                    id="edit-category"
                    value={editForm.category}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    required
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="edit-room">Room Number</label>
                  <input
                    id="edit-room"
                    type="text"
                    value={editForm.roomNumber}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        roomNumber: e.target.value,
                      }))
                    }
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="edit-description">Description</label>
                <textarea
                  id="edit-description"
                  rows={4}
                  value={editForm.description}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  required
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeEditModal}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
