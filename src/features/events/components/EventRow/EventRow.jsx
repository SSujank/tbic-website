// One event in the prototype's list style: date, title, time/place, places filled, action.
import { Link } from 'react-router-dom';
import { formatDate, formatTimeRange, isPast } from '@/lib/format';
import { StatusBadge } from '@/components/ui';
import './EventRow.css';

export default function EventRow({ event, myStatus, onRegister, active }) {
  const past = isPast(event.date);
  let capacity;
  if (event.status === 'cancelled') capacity = 'This event has been cancelled';
  else if (past) capacity = 'This event has finished';
  else if (event.spotsLeft === 0)
    capacity = `Event full — waitlist open${event.waitlistCount ? ` (${event.waitlistCount} waiting)` : ''}`;
  else capacity = `${event.taken} of ${event.capacity} places filled`;

  return (
    <article className={`card card-hover ${active ? 'border-secondary border-2' : ''}`}>
      <div className="card-body d-flex flex-wrap flex-md-nowrap align-items-center gap-3 gap-md-4 p-3 p-md-4">
        {event.image && <img className="event-row-img" src={event.image} alt="" loading="lazy" />}
        <div className="event-row-date">
          <div className="text-muted text-uppercase small fw-semibold">
            {formatDate(event.date, { month: 'short' })}
          </div>
          <div className="event-row-day">{formatDate(event.date, { day: '2-digit' })}</div>
        </div>
        <div className="flex-grow-1">
          <h2 className="h5 mb-1">
            <Link to={`/events/${event.id}`} className="event-row-title">
              {event.title}
            </Link>
          </h2>
          <div className="text-muted">
            <span className="visually-hidden">
              {formatDate(event.date, { weekday: 'long', day: 'numeric', month: 'long' })},{' '}
            </span>
            {formatTimeRange(event.start, event.end)} · {event.venue}
            {event.online ? '' : `, ${event.address.split(',').slice(-1)[0].trim()}`}
          </div>
          <div className="small text-muted mt-1">{capacity}</div>
        </div>
        <div className="d-flex flex-column align-items-md-end gap-2 ms-md-auto">
          {event.status === 'cancelled' ? (
            <StatusBadge status="cancelled" />
          ) : myStatus ? (
            <StatusBadge status={past ? 'past' : myStatus} />
          ) : past ? (
            <StatusBadge status="finished" />
          ) : null}
          {!myStatus && !past && event.status !== 'cancelled' && onRegister ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onRegister(event)}
              aria-expanded={active}
            >
              {event.spotsLeft === 0 ? 'Join waitlist' : 'Register'}
              <span className="visually-hidden"> for {event.title}</span>
            </button>
          ) : (
            <Link to={`/events/${event.id}`} className="btn btn-outline-primary">
              View details<span className="visually-hidden"> for {event.title}</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
