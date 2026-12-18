import { useEffect, useMemo, useState } from 'react'
import { AlertCircle, Bug, CheckCircle2, CircleDot, Clock3, RefreshCw } from 'lucide-react'
import CreateBugModal from '../components/CreateBugModal'
import DashboardHeader from '../components/DashboardHeader'
import RecentBugsTable from '../components/RecentBugsTable'
import Sidebar from '../components/Sidebar'
import StatCard from '../components/StatCard'
import { createBug, deleteBug, getBugs } from '../services/bugService'

function DashboardPage() {
  const [bugs, setBugs] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  function loadBugs() {
    setLoading(true)
    setError('')
    setRefreshKey((key) => key + 1)
  }

  useEffect(() => {
    let cancelled = false

    async function fetchBugs() {
      try {
        const result = await getBugs()
        if (!cancelled) setBugs(Array.isArray(result) ? result : [])
      } catch {
        if (!cancelled) {
          setError('We couldn’t load bugs. Check your connection to the API and try again.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchBugs()

    return () => {
      cancelled = true
    }
  }, [refreshKey])

  const visibleBugs = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return bugs
    return bugs.filter((bug) => `${bug.title} ${bug.description} ${bug.priority} ${bug.status}`.toLowerCase().includes(query))
  }, [bugs, search])

  const stats = [
    { label: 'Total Bugs', value: bugs.length, icon: Bug, tone: 'stat-blue' },
    { label: 'Open', value: bugs.filter((bug) => bug.status === 'Open').length, icon: CircleDot, tone: 'stat-amber' },
    { label: 'In Progress', value: bugs.filter((bug) => bug.status === 'In Progress').length, icon: Clock3, tone: 'stat-violet' },
    { label: 'Resolved', value: bugs.filter((bug) => bug.status === 'Resolved').length, icon: CheckCircle2, tone: 'stat-green' },
  ]

  async function handleCreateBug(form) {
    setSubmitting(true)
    try {
      const created = await createBug(form)
      setBugs((current) => [created, ...current])
      setShowCreate(false)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDeleteBug(bug) {
    if (!window.confirm(`Delete "${bug.title}"? This cannot be undone.`)) return
    try {
      await deleteBug(bug._id)
      setBugs((current) => current.filter((item) => item._id !== bug._id))
    } catch {
      setError('We couldn’t delete that bug. Please try again.')
    }
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <DashboardHeader search={search} onSearchChange={setSearch} onCreate={() => setShowCreate(true)} />
        <div className="dashboard-content">
          <div className="page-intro">
            <div><div className="eyebrow">OVERVIEW</div><h1>Dashboard</h1><p>Here’s what’s happening with your bugs today.</p></div>
            <button className="button button-primary intro-create" type="button" onClick={() => setShowCreate(true)}><Bug size={17} />Create Bug</button>
          </div>

          {error && (
            <div className="error-banner" role="alert">
              <AlertCircle size={18} /><span>{error}</span>
              <button type="button" onClick={loadBugs}><RefreshCw size={15} /> Retry</button>
            </div>
          )}

          <section className="stats-grid" aria-label="Bug statistics">
            {stats.map((stat) => <StatCard key={stat.label} {...stat} value={loading ? '—' : stat.value} />)}
          </section>

          <RecentBugsTable bugs={visibleBugs} loading={loading} onDelete={handleDeleteBug} />
          <footer className="dashboard-footer">BugTrack Lite <span>·</span> Keep your team shipping smoothly.</footer>
        </div>
      </main>
      {showCreate && <CreateBugModal onClose={() => setShowCreate(false)} onSubmit={handleCreateBug} submitting={submitting} />}
    </div>
  )
}

export default DashboardPage
