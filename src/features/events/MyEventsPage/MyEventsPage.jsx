import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { eventsService } from '@/features/events/eventsService';
import { useAsync } from '@/lib/useAsync';
import { formatDate, formatTimeRange, isPast } from '@/lib/format';
import {
  EmptyState,
  ErrorAlert,
  Loading,
  PageHeader,
  StatusBadge,
  useTitle,
} from '@/components/ui';
import './MyEventsPage.css';

const TABS = [
  ['upcoming', 'Upcoming'],
  ['waitlisted', 'Waitlisted'],
  ['past', 'Past'],
];

export default function MyEventsPage() {
  useTitle('My events');
  const { user } = useAuth();
  const { data, loading, error, reload } = useAsync(
    () => eventsService.getMyEvents(user.id),
    [user.id],
  );
  const [tab, setTab] = useState('upcoming');
  const [busy, setBusy] = useState(null);
  const [notice, setNotice] = useState('');

  const list = (data || []).filter((e) =>
    tab === 'past'
      ? isPast(e.date)
      : !isPast(e.date) &&
        (tab === 'waitlisted' ? e.myStatus === 'waitlisted' : e.myStatus === 'registered'),
  );
  if (tab === 'past') list.reverse();

  const cancel = async (e) => {
    if (
      !window.confirm(
        `Cancel your ${e.myStatus === 'waitlisted' ? 'waitlist place' : 'registration'} for ${e.title}?`,
      )
    )
      return;
    setBusy(e.id);
    await eventsService.cancelRegistration(e.id, user);
    await reload();
    setBusy(null);
    setNotice(`Your place at ${e.title} has been cancelled.`);
  };

  return (
    <div className="page-my-events">
      <PageHeader title="My events" subtitle="Events you've registered for or are waiting on.">
        <Link to="/events" className="btn btn-primary">
          Find more events
        </Link>
      </PageHeader>
      <div className="pill-tabs mb-3" role="group" aria-label="Show">
        {TABS.map(([k, label]) => (
          <button
            key={k}
            className={`btn ${tab === k ? 'btn-primary' : 'btn-light border'}`}
            aria-pressed={tab === k}
            onClick={() => setTab(k)}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">{notice && <div className="alert alert-success">{notice}</div>}</div>
      {loading && <Loading />}
      <ErrorAlert message={error} onRetry={reload} />
      {!loading && !error && list.length === 0 && (
        <EmptyState
          title={
            tab === 'past'
              ? 'No past events yet'
              : tab === 'waitlisted'
                ? "You're not on any waitlists"
                : 'No upcoming events'
          }
          text={
            tab === 'upcoming' ? 'Find a picnic, workshop or online catch-up to join.' : undefined
          }
          actionTo={tab === 'upcoming' ? '/events' : undefined}
          actionLabel="Browse events"
        />
      )}
      <div className="d-grid gap-3">
        {list.map((e) => (
          <article className="card" key={e.id}>
            <div className="card-body p-4 d-flex flex-wrap align-items-center gap-3">
              <div className="me-auto">
                <h2 className="h5 mb-1">
                  <Link to={`/events/${e.id}`} className="text-dark">
                    {e.title}
                  </Link>
                </h2>
                <div className="text-muted">
                  {formatDate(e.date, { weekday: 'long', day: 'numeric', month: 'long' })} ·{' '}
                  {formatTimeRange(e.start, e.end)} · {e.venue}
                </div>
                {(e.guests > 0 || e.notes) && (
                  <div className="small mt-1">
                    {e.guests > 0 && `+${e.guests} guest${e.guests > 1 ? 's' : ''}`}
                    {e.guests > 0 && e.notes && ' · '}
                    {e.notes && `Needs: ${e.notes}`}
                  </div>
                )}
              </div>
              <StatusBadge
                status={
                  e.status === 'cancelled' ? 'cancelled' : tab === 'past' ? 'past' : e.myStatus
                }
              />
              {tab !== 'past' && e.status !== 'cancelled' && (
                <button
                  className="btn btn-sm btn-outline-danger"
                  disabled={busy === e.id}
                  onClick={() => cancel(e)}
                >
                  {busy === e.id
                    ? 'Cancelling…'
                    : e.myStatus === 'waitlisted'
                      ? 'Leave waitlist'
                      : 'Cancel'}
                  <span className="visually-hidden"> {e.title}</span>
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
