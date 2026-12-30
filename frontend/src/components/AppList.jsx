export default function AppList({ applications, onEdit, onDelete }) {
  if (applications.length === 0) {
    return (
      <div className="card empty">
        <p>No applications found. Add your first one above!</p>
      </div>
    );
  }

  return (
    <div className="list">
      {applications.map((app) => (
        <div key={app._id} className="card app-item">
          <div className="app-info">
            <div className="app-header">
              <h3>{app.company}</h3>
              <span className={`badge badge-${app.status.toLowerCase()}`}>
                {app.status}
              </span>
            </div>
            <p className="role">{app.role}</p>
            <div className="meta">
              {app.stipend && <span>Stipend/CTC: {app.stipend}</span>}
              {app.interviewDate && (
                <span>
                  Interview: {new Date(app.interviewDate).toLocaleDateString()}
                </span>
              )}
            </div>
            {app.notes && <p className="notes">{app.notes}</p>}
          </div>

          <div className="app-actions">
            <button className="btn-secondary" onClick={() => onEdit(app)}>
              Edit
            </button>
            <button className="btn-danger" onClick={() => onDelete(app._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
