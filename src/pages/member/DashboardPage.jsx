import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { eventsService } from '../../services/eventsService';
import { contentService } from '../../services/contentService';
import { messagesService } from '../../services/messagesService';
import { notificationsService } from '../../services/notificationsService';
import { useAsync } from '../../services/useAsync';
import { formatDate, formatTimeRange, initials, isPast, timeAgo } from '../../services/format';
import { Loading, StatusBadge, useTitle } from '../../components/ui';

const TABS = [
  ['events', 'My Events'],
  ['saved', 'Saved Resources'],
  ['messages', 'Messages'],
];

export default function DashboardPage() {
  useTitle('My dashboard');
  const { user } = useAuth();
  const { state } = useLocation();
  const [tab, setTab] = useState('events');
  const events = useAsync(() => eventsService.getMyEvents(user.id), [user.id]);
  const saved = useAsync(() => contentService.getSaved(user.id), [user.id]);
  const convos = useAsync(() => messagesService.getConversations(user.id), [user.id]);
  const notes = useAsync(() => notificationsService.getMine(user.id), [user.id]);

  const myEvents = (events.data || [])
    .slice()
    .sort(
      (a, b) => Number(isPast(a.date)) - Number(isPast(b.date)) || a.date.localeCompare(b.date),
    );

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
        <div>
          <span className="eyebrow">Member Dashboard</span>
          <h1 className="h2 mb-0">Welcome back, {user.name.split(' ')[0]}</h1>
        </div>
      </div>

      {state?.welcome && (
        <div className="alert alert-success" role="status">
          Welcome to The Brain Injury Community! Your free account is ready. A good first step is to{' '}
          <Link to="/events">find an event near you</Link>.
        </div>
      )}

      <div className="card mb-4">
        <div className="card-body p-4 d-flex flex-wrap align-items-center gap-3">
          <span className="avatar avatar-lg" aria-hidden="true">
            {initials(user.name)}
          </span>
          <div className="me-auto">
            <h2 className="h4 mb-0">{user.name}</h2>
            <div className="text-muted">
              Member since {formatDate(user.joined, { month: 'long', year: 'numeric' })} ·{' '}
              {user.email}
            </div>
          </div>
          <Link to="/dashboard/profile" className="btn btn-outline-primary">
            Edit Profile
          </Link>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="pill-tabs mb-3" role="tablist" aria-label="Dashboard sections">
            {TABS.map(([key, label]) => (
              <button
                key={key}
                role="tab"
                id={`dtab-${key}`}
                aria-selected={tab === key}
                aria-controls="dash-panel"
                className={`btn ${tab === key ? 'btn-primary' : 'btn-light border'}`}
                onClick={() => setTab(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="card" role="tabpanel" id="dash-panel" aria-labelledby={`dtab-${tab}`}>
            <div className="card-body p-4">
              {tab === 'events' &&
                (events.loading ? (
                  <Loading />
                ) : myEvents.length === 0 ? (
                  <p className="mb-0">
                    You haven't registered for any events yet.{' '}
                    <Link to="/events">Browse events</Link>
                  </p>
                ) : (
                  <ul className="list-unstyled mb-0">
                    {myEvents.slice(0, 5).map((e, i) => (
                      <li
                        key={e.id}
                        className={`d-flex flex-wrap justify-content-between align-items-center gap-2 py-3 ${i ? 'border-top' : 'pt-0'}`}
                      >
                        <div>
                          <Link to={`/events/${e.id}`} className="fw-bold fs-5 text-dark">
                            {e.title}
                          </Link>
                          <div className="text-muted small">
                            {formatDate(e.date, { day: 'numeric', month: 'long' })} ·{' '}
                            {formatTimeRange(e.start, e.end)} · {e.venue}
                          </div>
                        </div>
                        <StatusBadge
                          status={
                            e.status === 'cancelled'
                              ? 'cancelled'
                              : isPast(e.date)
                                ? 'past'
                                : e.myStatus
                          }
                        />
                      </li>
                    ))}
                  </ul>
                ))}
              {tab === 'saved' &&
                (saved.loading ? (
                  <Loading />
                ) : saved.data.length === 0 ? (
                  <p className="mb-0">
                    Nothing saved yet. Use the Save button in the{' '}
                    <Link to="/resources">resource library</Link>.
                  </p>
                ) : (
                  <ul className="list-unstyled mb-0">
                    {saved.data.slice(0, 5).map((r, i) => (
                      <li
                        key={r.id}
                        className={`d-flex justify-content-between align-items-center gap-2 py-3 ${i ? 'border-top' : 'pt-0'}`}
                      >
                        <div>
                          <div className="fw-bold fs-5">{r.title}</div>
                          <div className="text-muted small">
                            {r.format} · saved {timeAgo(r.savedAt).toLowerCase()}
                          </div>
                        </div>
                        <Link to={`/resources/${r.id}`} className="btn btn-sm btn-outline-primary">
                          Open<span className="visually-hidden"> {r.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
              {tab === 'messages' &&
                (convos.loading ? (
                  <Loading />
                ) : convos.data.length === 0 ? (
                  <p className="mb-0">
                    No messages yet. <Link to="/dashboard/messages/new">Start a conversation</Link>
                  </p>
                ) : (
                  <ul className="list-unstyled mb-0">
                    {convos.data.slice(0, 5).map((c, i) => (
                      <li
                        key={c.other.id}
                        className={`d-flex justify-content-between align-items-center gap-2 py-3 ${i ? 'border-top' : 'pt-0'}`}
                      >
                        <div>
                          <div className="fw-bold">
                            {c.other.name}{' '}
                            {c.unread > 0 && (
                              <span className="status-badge new ms-1">{c.unread} new</span>
                            )}
                          </div>
                          <div
                            className="text-muted small text-truncate"
                            style={{ maxWidth: '28rem' }}
                          >
                            {c.last.body}
                          </div>
                        </div>
                        <Link
                          to={`/dashboard/messages/${c.other.id}`}
                          className="btn btn-sm btn-outline-primary"
                        >
                          Open
                          <span className="visually-hidden"> conversation with {c.other.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
            </div>
          </div>
        </div>

        <div className="col-lg-4 d-grid gap-4 align-content-start">
          <section className="card">
            <div className="card-body p-4">
              <h2 className="h6 text-uppercase text-muted fw-bold">Notifications</h2>
              {notes.loading && <Loading />}
              {notes.data?.length === 0 && <p className="mb-0">You're all caught up.</p>}
              <ul className="list-unstyled mb-0">
                {(notes.data || []).slice(0, 4).map((n, i) => (
                  <li key={n.id} className={`py-3 ${i ? 'border-top' : 'pt-1'}`}>
                    <div className="d-flex gap-2">
                      {!n.read && (
                        <span
                          className="mt-2 rounded-circle bg-secondary flex-shrink-0"
                          style={{ width: 8, height: 8 }}
                        >
                          <span className="visually-hidden">Unread: </span>
                        </span>
                      )}
                      <span>{n.text}</span>
                    </div>
                    <div className="small text-muted">{timeAgo(n.date)}</div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <section className="card">
            <div className="card-body p-4 d-grid gap-2">
              <h2 className="h6 text-uppercase text-muted fw-bold">Quick actions</h2>
              <Link to="/events" className="btn btn-outline-primary">
                Browse Events
              </Link>
              <Link to="/community" className="btn btn-outline-primary">
                Community Forum
              </Link>
              <Link to="/donate" className="btn btn-secondary">
                Make a Donation
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
