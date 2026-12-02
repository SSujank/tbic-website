// The dark "Registering" panel from the prototype: attending as, guests, access/dietary needs.
// Used on the events list (inline) and on each event's page.
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { eventsService } from '@/features/events/eventsService';
import { formatDate, formatTimeRange, formatMoney } from '@/lib/format';
import './EventRegisterPanel.css';

export default function EventRegisterPanel({ event, onDone, onClose, headingLevel = 2 }) {
  const { user, isLoggedIn } = useAuth();
  const location = useLocation();
  const [guests, setGuests] = useState(0);
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const H = `h${headingLevel}`;
  const full = event.spotsLeft === 0;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const status = await eventsService.register(event.id, user, { guests, notes });
      setResult(status);
      onDone?.(status);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="panel-dark register-panel" aria-labelledby={`reg-${event.id}`}>
      <div className="d-flex justify-content-between align-items-start gap-2">
        <span className="eyebrow eyebrow-dark">{full ? 'Join the waitlist' : 'Registering'}</span>
        {onClose && (
          <button type="button" className="btn btn-sm btn-outline-light" onClick={onClose}>
            Close
          </button>
        )}
      </div>
      <H id={`reg-${event.id}`} className="h4">
        {event.title}
      </H>
      <p className="mb-4">
        {formatDate(event.date, { day: 'numeric', month: 'long' })} ·{' '}
        {formatTimeRange(event.start, event.end)} · {event.venue}.{' '}
        {event.cost ? `${formatMoney(event.cost)} per person, paid on the day.` : 'Free.'}
      </p>

      {!isLoggedIn ? (
        <div className="d-flex flex-wrap gap-2 align-items-center">
          <span className="me-2">Please log in or create a free account to register.</span>
          <Link className="btn btn-secondary" to="/login" state={{ from: location.pathname }}>
            Log in to register
          </Link>
          <Link className="btn btn-outline-light" to="/register">
            Create a free account
          </Link>
        </div>
      ) : result ? (
        <div className="register-panel-result" role="status">
          {result === 'registered' ? (
            <>✓ You're on the list! A confirmation and reminder will be sent to {user.email}.</>
          ) : (
            <>✓ You're on the waitlist. We'll let you know straight away if a place opens up.</>
          )}{' '}
          <Link to="/dashboard/events" className="fw-semibold">
            See my events
          </Link>
        </div>
      ) : (
        <form onSubmit={submit} className="row g-3 align-items-end">
          <div className="col-md-4">
            <label className="form-label fw-semibold" htmlFor={`as-${event.id}`}>
              Attending as
            </label>
            <input
              id={`as-${event.id}`}
              className="form-control"
              value={`${user.name} (${user.role === 'admin' ? 'Admin' : 'Member'})`}
              readOnly
            />
          </div>
          <div className="col-6 col-md-2">
            <label className="form-label fw-semibold" htmlFor={`guests-${event.id}`}>
              Guests bringing
            </label>
            <select
              id={`guests-${event.id}`}
              className="form-select"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
            >
              {[0, 1, 2, 3].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold" htmlFor={`notes-${event.id}`}>
              Dietary / access needs (optional)
            </label>
            <input
              id={`notes-${event.id}`}
              className="form-control"
              placeholder="e.g. wheelchair access, gluten free"
              value={notes}
              maxLength={200}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          {error && (
            <div className="col-12">
              <div className="alert alert-danger mb-0" role="alert">
                {error}
              </div>
            </div>
          )}
          <div className="col-12">
            <button type="submit" className="btn btn-secondary btn-lg" disabled={busy}>
              {busy ? 'Saving…' : full ? 'Join the waitlist' : 'Confirm registration'}
            </button>
            {!full && event.spotsLeft < 1 + guests && (
              <span className="ms-3">
                Not enough places for your guests — you'll be added to the waitlist.
              </span>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
