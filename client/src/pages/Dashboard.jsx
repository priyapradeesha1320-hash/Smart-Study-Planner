import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../api.js'

const localDateKey = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`

const getReminderState = (session) => {
  if (session.status === 'Completed') return 'Completed'

  const today = localDateKey()
  const sessionDate = session.studyDate.slice(0, 10)
  if (sessionDate < today) return 'Overdue'
  if (sessionDate > today) return 'Upcoming'

  const now = new Date()
  const [hours, minutes] = session.reminderTime.split(':').map(Number)
  const reminder = new Date()
  reminder.setHours(hours, minutes, 0, 0)
  return now >= reminder ? 'Due Now' : 'Upcoming'
}

function Dashboard({ token }) {
  const [sessions, setSessions] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const loadSessions = async () => {
    setLoading(true)
    try {
      setSessions(await apiRequest('/sessions', { token }))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    apiRequest('/sessions', { token })
      .then((data) => {
        if (active) setSessions(data)
      })
      .catch((requestError) => {
        if (active) setError(requestError.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [token])

  const todaySessions = useMemo(
    () =>
      sessions.filter(
        (session) => session.studyDate.slice(0, 10) === localDateKey(),
      ),
    [sessions],
  )

  const overdueSessions = useMemo(
    () =>
      sessions.filter(
        (session) =>
          session.status === 'Pending' &&
          session.studyDate.slice(0, 10) < localDateKey(),
      ),
    [sessions],
  )

  const completed = todaySessions.filter(
    (session) => session.status === 'Completed',
  )
  const completedMinutes = completed.reduce(
    (total, session) => total + session.duration,
    0,
  )

  const updateStatus = async (session) => {
    try {
      await apiRequest(`/sessions/${session._id}`, {
        method: 'PUT',
        token,
        body: JSON.stringify({
          status: session.status === 'Completed' ? 'Pending' : 'Completed',
        }),
      })
      loadSessions()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const deleteSession = async (id) => {
    if (!window.confirm('Delete this study session?')) return

    try {
      await apiRequest(`/sessions/${id}`, {
        method: 'DELETE',
        token,
      })
      loadSessions()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Daily dashboard</p>
          <h1>Today&apos;s Study Plan</h1>
        </div>
        <Link className="button" to="/add">
          + Add Session
        </Link>
      </div>

      {error && <div className="alert">{error}</div>}

      <section className="progress-grid">
        <article className="card progress-card">
          <span>Completed</span>
          <strong>
            {completed.length} / {todaySessions.length}
          </strong>
          <p>sessions today</p>
        </article>
        <article className="card progress-card">
          <span>Minutes completed</span>
          <strong>{completedMinutes}</strong>
          <p>minutes studied</p>
        </article>
      </section>

      {loading ? (
        <p>Loading sessions...</p>
      ) : todaySessions.length === 0 ? (
        <div className="card empty-state">
          <h2>No sessions for today</h2>
          <p>Add a study session to start your daily plan.</p>
          <Link className="button" to="/add">
            Add your first session
          </Link>
        </div>
      ) : (
        <section className="session-list">
          {todaySessions.map((session) => {
            const reminderState = getReminderState(session)
            return (
              <article className="card session-card" key={session._id}>
                <div>
                  <span className={`badge ${reminderState.toLowerCase().replace(' ', '-')}`}>
                    {reminderState}
                  </span>
                  <h2>{session.subject}</h2>
                  <p>{session.topic}</p>
                  <p>
                    {session.duration} minutes at {session.reminderTime}
                  </p>
                </div>
                <div className="session-actions">
                  <button
                    className="button"
                    type="button"
                    onClick={() => updateStatus(session)}
                  >
                    {session.status === 'Completed'
                      ? 'Back to Pending'
                      : 'Mark Completed'}
                  </button>
                  <Link className="button secondary" to={`/edit/${session._id}`}>
                    Edit
                  </Link>
                  <button
                    className="button danger"
                    type="button"
                    onClick={() => deleteSession(session._id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            )
          })}
        </section>
      )}

      {overdueSessions.length > 0 && (
        <section className="overdue-section">
          <h2>Overdue</h2>
          {overdueSessions.map((session) => (
            <article className="card session-card" key={session._id}>
              <div>
                <span className="badge overdue">Overdue</span>
                <h3>{session.subject}</h3>
                <p>{session.topic}</p>
                <p>
                  {session.studyDate.slice(0, 10)} - {session.duration} minutes
                </p>
              </div>
              <button
                className="button"
                type="button"
                onClick={() => updateStatus(session)}
              >
                Mark Completed
              </button>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

export default Dashboard
