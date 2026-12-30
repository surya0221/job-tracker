import { useEffect, useState } from 'react';

const initialState = {
  company: '',
  role: '',
  status: 'Applied',
  stipend: '',
  interviewDate: '',
  notes: '',
};

export default function AppForm({ onSubmit, editingApp, onCancel }) {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingApp) {
      setForm({
        company: editingApp.company || '',
        role: editingApp.role || '',
        status: editingApp.status || 'Applied',
        stipend: editingApp.stipend || '',
        interviewDate: editingApp.interviewDate
          ? editingApp.interviewDate.slice(0, 10)
          : '',
        notes: editingApp.notes || '',
      });
    } else {
      setForm(initialState);
    }
    setError('');
  }, [editingApp]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) {
      setError('Company name and Role are required.');
      return;
    }
    setError('');
    await onSubmit(form);
    if (!editingApp) setForm(initialState);
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{editingApp ? 'Edit Application' : 'Add New Application'}</h2>
      {error && <p className="error-text">{error}</p>}

      <div className="form-grid">
        <input
          name="company"
          placeholder="Company Name *"
          value={form.company}
          onChange={handleChange}
        />
        <input
          name="role"
          placeholder="Role (e.g. Software Developer Intern) *"
          value={form.role}
          onChange={handleChange}
        />
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="Applied">Applied</option>
          <option value="Shortlisted">Shortlisted</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
        <input
          name="stipend"
          placeholder="Stipend / CTC (optional)"
          value={form.stipend}
          onChange={handleChange}
        />
        <input
          type="date"
          name="interviewDate"
          value={form.interviewDate}
          onChange={handleChange}
        />
      </div>

      <textarea
        name="notes"
        placeholder="Notes (interview round, tech stack, deadlines...)"
        rows="2"
        value={form.notes}
        onChange={handleChange}
      />

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {editingApp ? 'Update Application' : 'Add Application'}
        </button>
        {editingApp && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
