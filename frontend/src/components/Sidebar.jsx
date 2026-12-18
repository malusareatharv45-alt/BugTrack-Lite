import { Bug, LayoutDashboard, ListChecks, Settings } from 'lucide-react'

const navigation = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'All Bugs', icon: ListChecks },
  { label: 'Settings', icon: Settings },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <a className="brand" href="/" aria-label="BugTrack Lite home">
        <span className="brand-mark"><Bug size={19} /></span>
        <span>BugTrack<span className="brand-light"> Lite</span></span>
      </a>

      <div className="sidebar-label">WORKSPACE</div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigation.map(({ label, icon: Icon }) => (
          <button
            className={`nav-item${label === 'Dashboard' ? ' active' : ''}`}
            key={label}
            type="button"
            aria-current={label === 'Dashboard' ? 'page' : undefined}
          >
            <Icon size={18} strokeWidth={1.8} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-avatar">BT</div>
        <div>
          <div className="sidebar-user">BugTrack Team</div>
          <div className="sidebar-role">Workspace</div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
