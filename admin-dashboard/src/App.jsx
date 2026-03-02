import { useState, useEffect } from 'react';

function App() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/api/contact`);
      if (!response.ok) throw new Error('Failed to fetch submissions');
      const data = await response.json();
      setSubmissions(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const response = await fetch(`${API_URL}/api/contact/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (!response.ok) throw new Error('Failed to update status');
      fetchSubmissions();
    } catch (err) {
      alert('Error updating status: ' + err.message);
    }
  };

  const deleteSubmission = async (id) => {
    if (!confirm('Are you sure you want to delete this submission?')) return;
    try {
      const response = await fetch(`${API_URL}/api/contact/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete submission');
      fetchSubmissions();
    } catch (err) {
      alert('Error deleting submission: ' + err.message);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredSubmissions = submissions
    .filter(sub => filter === 'all' || sub.status === filter)
    .filter(sub => 
      searchTerm === '' || 
      sub.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.company.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const statusCounts = {
    all: submissions.length,
    new: submissions.filter(s => s.status === 'new').length,
    read: submissions.filter(s => s.status === 'read').length,
    replied: submissions.filter(s => s.status === 'replied').length
  };

  return (
    <div className="admin-container">
      <header className="admin-header">
        <div className="header-content">
          <h1>📋 Kripio Admin Dashboard</h1>
          <p>Contact Form Submissions</p>
        </div>
        <button className="refresh-btn" onClick={fetchSubmissions}>
          🔄 Refresh
        </button>
      </header>

      <div className="admin-stats">
        <div className="stat-card">
          <span className="stat-number">{statusCounts.all}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-card new">
          <span className="stat-number">{statusCounts.new}</span>
          <span className="stat-label">New</span>
        </div>
        <div className="stat-card read">
          <span className="stat-number">{statusCounts.read}</span>
          <span className="stat-label">Read</span>
        </div>
        <div className="stat-card replied">
          <span className="stat-number">{statusCounts.replied}</span>
          <span className="stat-label">Replied</span>
        </div>
      </div>

      <div className="filters-section">
        <div className="filter-tabs">
          {['all', 'new', 'read', 'replied'].map(status => (
            <button
              key={status}
              className={`filter-tab ${filter === status ? 'active' : ''}`}
              onClick={() => setFilter(status)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search by name, email, or company..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading submissions...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          ⚠️ Error: {error}
        </div>
      )}

      {!loading && !error && filteredSubmissions.length === 0 && (
        <div className="empty-state">
          <p>📭 No submissions found</p>
        </div>
      )}

      {!loading && !error && filteredSubmissions.length > 0 && (
        <div className="submissions-grid">
          {filteredSubmissions.map((submission) => (
            <div key={submission._id} className={`submission-card status-${submission.status}`}>
              <div className="card-header">
                <div className="submitter-info">
                  <h3>{submission.fullName}</h3>
                  <span className={`status-badge ${submission.status}`}>
                    {submission.status}
                  </span>
                </div>
                <span className="submission-date">{formatDate(submission.createdAt)}</span>
              </div>

              <div className="card-content">
                <div className="info-row">
                  <span className="label">📧 Email:</span>
                  <a href={`mailto:${submission.email}`}>{submission.email}</a>
                </div>

                {submission.phone && (
                  <div className="info-row">
                    <span className="label">📱 Phone:</span>
                    <span>{submission.countryCode} {submission.phone}</span>
                  </div>
                )}

                {submission.company && (
                  <div className="info-row">
                    <span className="label">🏢 Company:</span>
                    <span>{submission.company}</span>
                  </div>
                )}

                <div className="info-row">
                  <span className="label">🛠️ Build Type:</span>
                  <span>{submission.buildType}</span>
                </div>

                <div className="info-row">
                  <span className="label">💰 Budget:</span>
                  <span>{submission.budget}</span>
                </div>

                <div className="info-row">
                  <span className="label">⏱️ Timeline:</span>
                  <span>{submission.timeline}</span>
                </div>

                <div className="info-row details">
                  <span className="label">📝 Details:</span>
                  <p className="details-text">{submission.details}</p>
                </div>
              </div>

              <div className="card-actions">
                <select
                  value={submission.status}
                  onChange={(e) => updateStatus(submission._id, e.target.value)}
                  className="status-select"
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                </select>
                <button
                  className="delete-btn"
                  onClick={() => deleteSubmission(submission._id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
