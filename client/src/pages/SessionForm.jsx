import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { apiRequest } from '../api.js'

const emptyForm = {
  subject: '',
  topic: '',
  studyDate: '',
  duration: '',
  reminderTime: '',
  status: 'Pending',
}

function SessionForm({ token }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!id) return

    apiRequest(`/sessions/${id}`, { token })
      .then((session) => {
        setForm({
          subject: session.subject,
          topic: session.topic,
          studyDate: session.studyDate.slice(0, 10),
          duration: session.duration,
          reminderTime: session.reminderTime,
          status: session.status,
        })
      })
      .catch((requestError) => setError(requestError.message))
  }, [id, token])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (Number(form.duration) <= 0) {
      setError('Duration must be greater than 0')
      return
    }

    setLoading(true)
    try {
      await apiRequest(id ? `/sessions/${id}` : '/sessions', {
        method: id ? 'PUT' : 'POST',
        token,
        body: JSON.stringify({ ...form, duration: Number(form.duration) }),
      })
      navigate('/dashboard')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">{id ? 'Update plan' : 'New plan'}</p>
          <h1>{id ? 'Edit Study Session' : 'Add Study Session'}</h1>
        </div>
        <Link className="button secondary" to="/dashboard">
          Back
        </Link>
      </div>
      <form className="card form-card" onSubmit={handleSubmit}>
        {error && <div className="alert">{error}</div>}
        <label>
          Subject
          <input
            required
            value={form.subject}
            onChange={(event) =>
              setForm({ ...form, subject: event.target.value })
            }
          />
        </label>
        <label>
          Topic
          <input
            required
            value={form.topic}
            onChange={(event) => setForm({ ...form, topic: event.target.value })}
          />
        </label>
        <div className="form-grid">
          <label>
            Study Date
            <input
              type="date"
              required
              value={form.studyDate}
              onChange={(event) =>
                setForm({ ...form, studyDate: event.target.value })
              }
            />
          </label>
          <label>
            Reminder Time
            <input
              type="time"
              required
              value={form.reminderTime}
              onChange={(event) =>
                setForm({ ...form, reminderTime: event.target.value })
              }
            />
          </label>
        </div>
        <div className="form-grid">
          <label>
            Duration (minutes)
            <input
              type="number"
              min="1"
              required
              value={form.duration}
              onChange={(event) =>
                setForm({ ...form, duration: event.target.value })
              }
            />
          </label>
          <label>
            Status
            <select
              value={form.status}
              onChange={(event) =>
                setForm({ ...form, status: event.target.value })
              }
            >
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </label>
        </div>
        <button className="button" disabled={loading}>
          {loading ? 'Saving...' : id ? 'Save Changes' : 'Add Session'}
        </button>
      </form>
    </main>
  )
}

export default SessionForm
