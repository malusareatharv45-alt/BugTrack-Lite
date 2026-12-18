import { useState } from 'react'
import { X } from 'lucide-react'

function CreateBugModal({ onClose, onSubmit, submitting }) {
  const [form, setForm] = useState({ title: '', description: '', priority: 'Medium', status: 'Open' })
  const [error, setError] = useState('')

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    try {
      await onSubmit(form)
    } catch (submitError) {
      setError(submitError.message || 'Unable to create bug. Please try again.')
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="create-bug-title">
        <div className="modal-heading">
          <div><h2 id="create-bug-title">Create a bug</h2><p>Add an issue to your workspace.</p></div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={19} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <label className="form-field">Bug title<input name="title" value={form.title} onChange={updateField} maxLength="100" required autoFocus placeholder="Briefly describe the issue" /></label>
          <label className="form-field">Description<textarea name="description" value={form.description} onChange={updateField} required rows="4" placeholder="What happened, and how can it be reproduced?" /></label>
          <div className="form-row">
            <label className="form-field">Priority<select name="priority" value={form.priority} onChange={updateField}><option>Low</option><option>Medium</option><option>High</option></select></label>
            <label className="form-field">Status<select name="status" value={form.status} onChange={updateField}><option>Open</option><option>In Progress</option><option>Resolved</option></select></label>
          </div>
          {error && <div className="form-error" role="alert">{error}</div>}
          <div className="modal-actions"><button className="button button-secondary" type="button" onClick={onClose}>Cancel</button><button className="button button-primary" type="submit" disabled={submitting}>{submitting ? 'Creating…' : 'Create bug'}</button></div>
        </form>
      </section>
    </div>
  )
}

export default CreateBugModal
