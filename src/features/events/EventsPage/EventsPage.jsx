import { useEffect, useRef, useState } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { eventsService } from '@/features/events/eventsService';
import { useAsync } from '@/lib/useAsync';
import { isPast } from '@/lib/format';
import { EmptyState, ErrorAlert, Loading, useTitle } from '@/components/ui';
import EventRow from '@/features/events/components/EventRow/EventRow';
import EventRegisterPanel from '@/features/events/components/EventRegisterPanel/EventRegisterPanel';
import PageHero from '@/components/PageHero/PageHero';
import './EventsPage.css';

const FILTERS = [
  { key: 'all', label: 'All events' },
  { key: 'Picnic', label: 'Picnics' },
  { key: 'Workshop', label: 'Workshops' },
  { key: 'Online', label: 'Online' },
  { key: 'past', label: 'Past events' },
];

export default function EventsPage() {
  useTitle('Events');
  const { user } = useAuth();
  const events = useAsync(() => eventsService.getAll(), []);
  const statuses = useAsync(
    () => (user ? eventsService.getMyStatuses(user.id) : Promise.resolve({})),
    [user?.id],
  );
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [registering, setRegistering] = useState(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (registering) panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [registering]);

  const list = (events.data || [])
    .filter((e) => (filter === 'past' ? isPast(e.date) : !isPast(e.date)))
    .filter(
      (e) =>
        filter === 'all' ||
        filter === 'past' ||
        e.type === filter ||
        (filter === 'Online' && e.online),
    )
    .filter((e) =>
      `${e.title} ${e.venue} ${e.address}`.toLowerCase().includes(search.trim().toLowerCase()),
    );
  if (filter === 'past') list.reverse();

  const onDone = () => {
    events.reload();
    statuses.reload();
  };

  return (
    <div className="page-events">
      <PageHero
        title="Events"
        lead="Community picnics, workshops and member events. Browse what's coming up and register online — confirmation and reminders are sent straight to your inbox."
        image="/images/events-picnic.jpg"
        imageAlt="Members relaxing together on picnic rugs in the park"
      />
      <section className="section-aqua py-4">
        <div className="container">
          <div className="d-flex flex-wrap gap-3 align-items-center">
            <div className="pill-tabs" role="group" aria-label="Filter events">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={`btn ${filter === f.key ? 'btn-primary' : 'btn-outline-primary bg-white'}`}
                  aria-pressed={filter === f.key}
                  onClick={() => {
                    setFilter(f.key);
                    setRegistering(null);
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="events-search ms-lg-auto">
              <label htmlFor="event-search" className="visually-hidden">
                Search events by name or place
              </label>
              <input
                id="event-search"
                type="search"
                className="form-control"
                placeholder="Search by name or place"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container py-5">
        {events.loading && <Loading label="Loading events…" />}
        <ErrorAlert message={events.error} onRetry={events.reload} />
        {!events.loading && !events.error && (
          <>
            <p className="text-muted" aria-live="polite">
              {list.length} {list.length === 1 ? 'event' : 'events'}
            </p>
            {list.length === 0 ? (
              <EmptyState
                title="No events found"
                text="Try another filter, or check back soon — new picnics are added every month."
              />
            ) : (
              <div className="d-grid gap-3">
                {list.map((e) => (
                  <div key={e.id} className="d-grid gap-3">
                    <EventRow
                      event={e}
                      myStatus={statuses.data?.[e.id]}
                      active={registering?.id === e.id}
                      onRegister={(ev) => setRegistering(registering?.id === ev.id ? null : ev)}
                    />
                    {registering?.id === e.id && (
                      <div ref={panelRef}>
                        <EventRegisterPanel
                          event={e}
                          onDone={onDone}
                          onClose={() => setRegistering(null)}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
