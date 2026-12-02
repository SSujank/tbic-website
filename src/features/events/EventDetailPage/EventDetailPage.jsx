import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { eventsService } from '@/features/events/eventsService';
import { useAsync } from '@/lib/useAsync';
import { formatLongDate, formatMoney, formatTimeRange, isPast } from '@/lib/format';
import { ErrorAlert, Loading, StatusBadge, useTitle } from '@/components/ui';
import EventRegisterPanel from '@/features/events/components/EventRegisterPanel/EventRegisterPanel';
import Icon from '@/components/Icon/Icon';
import './EventDetailPage.css';

export default function EventDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const event = useAsync(() => eventsService.getById(id), [id]);
  const mine = useAsync(() => eventsService.getMyRegistration(id, user?.id), [id, user?.id]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  useTitle(event.data?.title || 'Event');

  if (event.loading)
    return (
      <div className="container py-5">
        <Loading label="Loading event…" />
      </div>
    );
  if (event.error)
    return (
      <div className="container py-5">
        <ErrorAlert message={event.error} />
        <Link to="/events">← Back to all events</Link>
      </div>
    );

  const e = event.data;
  const past = isPast(e.date);
  const reg = mine.data;

  const cancel = async () => {
    if (
      !window.confirm(
        `Cancel your ${reg.status === 'waitlisted' ? 'waitlist place' : 'registration'} for ${e.title}?`,
      )
    )
      return;
    setBusy(true);
    await eventsService.cancelRegistration(e.id, user);
    setNotice('Your registration has been cancelled.');
    await Promise.all([event.reload(), mine.reload()]);
    setBusy(false);
  };

  return (
    <div className="page-event-detail container py-5">
      <Link to="/events" className="d-inline-flex align-items-center gap-1 mb-4">
        <Icon name="back" size={18} /> All events
      </Link>
      <div className="row g-4 g-lg-5">
        <div className="col-lg-7">
          <span className="eyebrow">{e.type}</span>
          <h1>{e.title}</h1>
          {e.status === 'cancelled' && (
            <div className="alert alert-danger">
              This event has been cancelled. We're sorry for any inconvenience.
            </div>
          )}
          {e.description.split(/\n\n+/).map((p, i) => (
            <p key={i} className={i === 0 ? 'lead' : ''}>
              {p}
            </p>
          ))}
          <p>
            Questions? Call <a href="tel:0493110693">0493 110 693</a> or email{' '}
            <a href="mailto:info@tbic.org.au">info@tbic.org.au</a>.
          </p>
        </div>
        <aside className="col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="h5">Event details</h2>
              <ul className="list-unstyled d-grid gap-3 my-3">
                <li className="d-flex gap-3">
                  <Icon name="calendar" className="text-primary mt-1" />
                  <span>{formatLongDate(e.date)}</span>
                </li>
                <li className="d-flex gap-3">
                  <Icon name="clock" className="text-primary mt-1" />
                  <span>{formatTimeRange(e.start, e.end)}</span>
                </li>
                <li className="d-flex gap-3">
                  <Icon name="pin" className="text-primary mt-1" />
                  <span>
                    <strong>{e.venue}</strong>
                    <br />
                    {e.address}
                  </span>
                </li>
                <li className="d-flex gap-3">
                  <Icon name="heart" className="text-primary mt-1" />
                  <span>
                    {e.cost
                      ? `${formatMoney(e.cost)} per person · companion cards accepted`
                      : 'Free'}
                  </span>
                </li>
                <li className="d-flex gap-3">
                  <Icon name="users" className="text-primary mt-1" />
                  <span>
                    {e.spotsLeft > 0
                      ? `${e.spotsLeft} of ${e.capacity} places left`
                      : `Full${e.waitlistCount ? ` · ${e.waitlistCount} on the waitlist` : ' · waitlist open'}`}
                  </span>
                </li>
              </ul>
              {notice && (
                <div className="alert alert-success" role="status">
                  {notice}
                </div>
              )}
              {reg && (
                <div className="border rounded-3 p-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <strong>Your place</strong>
                    <StatusBadge status={past ? 'past' : reg.status} />
                  </div>
                  <p className="mb-2 small">
                    {reg.guests
                      ? `You + ${reg.guests} guest${reg.guests > 1 ? 's' : ''}`
                      : 'Just you'}
                    {reg.notes ? ` · Needs: ${reg.notes}` : ''}
                  </p>
                  {!past && e.status !== 'cancelled' && (
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={cancel}
                      disabled={busy}
                    >
                      {busy
                        ? 'Cancelling…'
                        : reg.status === 'waitlisted'
                          ? 'Leave waitlist'
                          : 'Cancel my registration'}
                    </button>
                  )}
                </div>
              )}
              {past && !reg && <p className="mb-0 text-muted">This event has finished.</p>}
            </div>
          </div>
        </aside>
      </div>
      {!past && !reg && !mine.loading && e.status !== 'cancelled' && (
        <div className="mt-5">
          <EventRegisterPanel
            event={e}
            onDone={(status) => {
              setNotice(
                status === 'registered'
                  ? "You're on the list! A confirmation and reminder will be sent to your email."
                  : "You're on the waitlist. We'll let you know straight away if a place opens up.",
              );
              event.reload();
              mine.reload();
            }}
          />
        </div>
      )}
    </div>
  );
}
