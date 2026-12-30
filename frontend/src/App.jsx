import { useEffect, useState } from 'react';
import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from './services/api';
import AppForm from './components/AppForm';
import AppList from './components/AppList';
import './App.css';

export default function App() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [editingApp, setEditingApp] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const fetchApps = async () => {
    try {
      setLoading(true);
      setApiError('');
      const params = {};
      if (statusFilter !== 'All') params.status = statusFilter;
      if (search.trim()) params.search = search.trim();
      const { data } = await getApplications(params);
      setApplications(data);
    } catch (err) {
      setApiError('Failed to load applications. Is the backend running on port 5001?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApps();
  }, [statusFilter, search]);

  const handleSave = async (formData) => {
    try {
      setApiError('');
      if (editingApp) {
        await updateApplication(editingApp._id, formData);
        setEditingApp(null);
      } else {
        await createApplication(formData);
      }
      fetchApps();
    } catch (err) {
      setApiError(err.response?.data?.message || 'Error saving application.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    try {
      setApiError('');
      await deleteApplication(id);
      fetchApps();
    } catch (err) {
      setApiError('Error deleting application.');
    }
  };

  const shortlistedCount = applications.filter(
    (a) => a.status === 'Shortlisted'
  ).length;
  const interviewCount = applications.filter(
    (a) => a.status === 'Interview'
  ).length;

  return (
    <div className="container">
      <header className="header">
        <h1>Job Application Tracker</h1>
        <p>Track your internships, interviews, and placement drives in one place.</p>
      </header>

      <div className="stats">
        <div className="stat-card">
          <span>Showing</span>
          <strong>{applications.length}</strong>
        </div>
        <div className="stat-card">
          <span>Shortlisted</span>
          <strong>{shortlistedCount}</strong>
        </div>
        <div className="stat-card">
          <span>Interviews</span>
          <strong>{interviewCount}</strong>
        </div>
      </div>

      {apiError && <div className="banner-error">{apiError}</div>}

      <AppForm
        onSubmit={handleSave}
        editingApp={editingApp}
        onCancel={() => setEditingApp(null)}
      />

      <div className="card filters">
        <input
          placeholder="Search by company name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Applied">Applied</option>
          <option value="Shortlisted">Shortlisted</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {loading ? (
        <p className="loading">Loading applications...</p>
      ) : (
        <AppList
          applications={applications}
          onEdit={setEditingApp}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
