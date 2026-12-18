import { Bell, Plus, Search } from 'lucide-react'

function DashboardHeader({ search, onSearchChange, onCreate }) {
  return (
    <header className="topbar">
      <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-divider">/</span><strong>Dashboard</strong></div>
      <div className="topbar-actions">
        <label className="search-box">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search bugs..."
            aria-label="Search bugs"
          />
          <kbd>⌘ K</kbd>
        </label>
        <button className="icon-button notification-button" type="button" aria-label="Notifications">
          <Bell size={18} />
          <span className="notification-dot" />
        </button>
        <div className="topbar-avatar" aria-label="User account">A</div>
      </div>
      <button className="button button-primary header-create" type="button" onClick={onCreate}>
        <Plus size={18} />
        <span>Create Bug</span>
      </button>
    </header>
  )
}

export default DashboardHeader
