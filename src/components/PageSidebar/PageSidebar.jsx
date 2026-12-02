// "Join us" + "Coming events" side column, used on information pages (like the current TBIC site).
import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { eventsService } from '@/features/events/eventsService';
import { useAsync } from '@/lib/useAsync';
import { formatDate, formatTimeRange } from '@/lib/format';
import './PageSidebar.css';

export default function PageSidebar() {
  const { isLoggedIn } = useAuth();
  const events = useAsync(() => eventsService.getUpcoming(3), []);

  return (
    <aside className="page-sidebar" aria-label="Join us and coming events">
      <section className="page-sidebar-block page-sidebar-join">
        <h2>Join us</h2>
        <p>
          If you or your family have been directly involved with someone with a brain injury, or your organisation
          would like to be involved in one of our programs, we would love to have you on board!
        </p>
        <Link to={isLoggedIn ? '/dashboard' : '/register'} className="btn btn-light-pill">
          {isLoggedIn ? 'Go to my dashboard' : 'Join the community'}
        </Link>
      </section>

      <section className="page-sidebar-block">
        <h2>Coming events</h2>
        <ul className="sidebar-events">
          {(events.data || []).map((e) => (
            <li key={e.id}>
              <span className="sidebar-events-date" aria-hidden="true">
                <span>{formatDate(e.date, { month: 'short' })}</span>
                <strong>{formatDate(e.date, { day: 'numeric' })}</strong>
              </span>
              <span>
                <span className="small text-muted d-block">
                  <span className="visually-hidden">{formatDate(e.date, { weekday: 'long', day: 'numeric', month: 'long' })}, </span>
                  {formatTimeRange(e.start, e.end)}
                </span>
                <Link to={`/events/${e.id}`}>{e.title}</Link>
              </span>
            </li>
          ))}
        </ul>
        <Link to="/events" className="btn btn-primary">
          View calendar
        </Link>
      </section>
    </aside>
  );
}
