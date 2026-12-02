import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { eventsService } from '@/features/events/eventsService';
import { useAsync } from '@/lib/useAsync';
import { formatDate, formatTimeRange, isPast } from '@/lib/format';
import { ErrorAlert, Loading, PageHeader, StatusBadge, useTitle } from '@/components/ui';
import './AdminEventsPage.css';

export default function AdminEventsPage() {
  useTitle('Manage events');
  const { user } = useAuth();
  const { state } = useLocation();
  const { data, loading, error, reload } = useAsync(() => eventsService.getAllAdmin(), []);
  const [filter, setFilter] = useState('upcoming');
  const [busy, setBusy] = useState(null);

  const events = (data || []).filter((e) =>
    filter === 'upcoming' ? !isPast(e.date) : filter === 'past' ? isPast(e.date) : true,
  );
  if (filter === 'upcoming') events.reverse();

  const toggle = async (e) => {
    const cancelling = e.status !== 'cancelled';
    if (
      cancelling &&
      !window.confirm(
        `Cancel "${e.title}"? Everyone registered (${e.taken} people) will be notified.`,
      )
    )
      return;
    setBusy(e.id);
    await eventsService.setStatus(e.id, cancelling ? 'cancelled' : 'published', user.name);
    await reload();
    setBusy(null);
  };

  return (
    <div className="page-admin-events">
      <PageHeader
        title="Events"
        subtitle="Create events, track registrations and manage waitlists."
      >
        <Link to="/admin/events/new" className="btn btn-secondary">
          + New event
        </Link>
      </PageHeader>
      {state?.saved && (
        <div className="alert alert-success" role="status">
          "{state.saved}" has been saved.
        </div>
      )}
      <div className="pill-tabs mb-3" role="group" aria-label="Show">
        {['upcoming', 'past', 'all'].map((f) => (
          <button
            key={f}
            className={`btn text-capitalize ${filter === f ? 'btn-primary' : 'btn-light border'}`}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      {loading && <Loading />}
      <ErrorAlert message={error} onRetry={reload} />
      {data && (
        <div className="card">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col">Event</th>
                  <th scope="col">Date</th>
                  <th scope="col">Places</th>
                  <th scope="col">Status</th>
                  <th scope="col">
                    <span className="visually-hidden">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {events.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-4">
                      No events here.
                    </td>
                  </tr>
                )}
                {events.map((e) => (
                  <tr key={e.id}>
                    <td>
                      <span className="fw-semibold">{e.title}</span>
                      <div className="small text-muted">
                        {e.type} · {e.venue}
                      </div>
                    </td>
                    <td className="text-nowrap">
                      {formatDate(e.date)}
                      <div className="small text-muted">{formatTimeRange(e.start, e.end)}</div>
                    </td>
                    <td className="places-cell">
                      {e.taken} / {e.capacity}
                      {e.waitlistCount > 0 && (
                        <span className="small text-muted"> · {e.waitlistCount} waiting</span>
                      )}
                      <div className="progress progress-thin mt-1" aria-hidden="true">
                        <div
                          className="progress-bar"
                          style={{ width: `${Math.min((e.taken / e.capacity) * 100, 100)}%` }}
                        />
                      </div>
                    </td>
                    <td>
                      <StatusBadge
                        status={
                          e.status === 'cancelled'
                            ? 'cancelled'
                            : isPast(e.date)
                              ? 'finished'
                              : 'published'
                        }
                      />
                    </td>
                    <td className="text-end text-nowrap">
                      <Link
                        className="btn btn-sm btn-outline-primary me-1"
                        to={`/admin/events/${e.id}/attendees`}
                      >
                        Attendees<span className="visually-hidden"> for {e.title}</span>
                      </Link>
                      <Link
                        className="btn btn-sm btn-outline-primary me-1"
                        to={`/admin/events/${e.id}/edit`}
                      >
                        Edit<span className="visually-hidden"> {e.title}</span>
                      </Link>
                      {!isPast(e.date) && (
                        <button
                          className={`btn btn-sm ${e.status === 'cancelled' ? 'btn-outline-success' : 'btn-outline-danger'}`}
                          disabled={busy === e.id}
                          onClick={() => toggle(e)}
                        >
                          {e.status === 'cancelled' ? 'Restore' : 'Cancel'}
                          <span className="visually-hidden"> {e.title}</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
