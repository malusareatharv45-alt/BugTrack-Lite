import { ArrowDown, ArrowUp, ArrowUpDown, Ellipsis, Inbox, Trash2 } from 'lucide-react'

function PriorityBadge({ priority }) {
  const value = priority || 'Medium'
  const icon = value === 'High' ? <ArrowUp size={13} /> : value === 'Low' ? <ArrowDown size={13} /> : <ArrowUpDown size={13} />
  return <span className={`priority-badge priority-${value.toLowerCase()}`}>{icon}{value}</span>
}

function StatusBadge({ status }) {
  const value = status || 'Open'
  return <span className={`status-badge status-${value.toLowerCase().replace(/\s+/g, '-')}`}><span className="status-dot" />{value}</span>
}

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? '—'
    : new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
}

function RecentBugsTable({ bugs, loading, onDelete }) {
  return (
    <section className="panel bugs-panel">
      <div className="panel-heading">
        <div>
          <h2>Recent Bugs</h2>
          <p>Track and manage reported issues</p>
        </div>
        <button className="text-button" type="button">View all bugs <span aria-hidden="true">→</span></button>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Bug Title</th>
              <th scope="col">Priority</th>
              <th scope="col">Status</th>
              <th scope="col">Created Date</th>
              <th scope="col" className="actions-heading">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="table-message" colSpan="5">Loading bugs…</td></tr>
            ) : bugs.length === 0 ? (
              <tr>
                <td className="table-message" colSpan="5">
                  <div className="empty-state"><Inbox size={24} /><span>No bugs found</span><small>Create a bug to see it listed here.</small></div>
                </td>
              </tr>
            ) : bugs.map((bug) => (
              <tr key={bug._id}>
                <td>
                  <div className="bug-title">{bug.title}</div>
                  {bug.description && <div className="bug-description">{bug.description}</div>}
                </td>
                <td><PriorityBadge priority={bug.priority} /></td>
                <td><StatusBadge status={bug.status} /></td>
                <td className="date-cell">{formatDate(bug.createdAt)}</td>
                <td>
                  <button className="row-action" type="button" onClick={() => onDelete(bug)} aria-label={`Delete ${bug.title}`}>
                    <Trash2 size={16} />
                  </button>
                  <button className="row-action more-action" type="button" aria-label={`More actions for ${bug.title}`}><Ellipsis size={17} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!loading && bugs.length > 0 && <div className="table-footer">Showing <strong>{bugs.length}</strong> {bugs.length === 1 ? 'bug' : 'bugs'}</div>}
    </section>
  )
}

export default RecentBugsTable
