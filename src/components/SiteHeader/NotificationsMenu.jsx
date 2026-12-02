// Bell icon with unread count; opens the latest notifications.
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { notificationsService } from '@/features/notifications/notificationsService';
import { timeAgo } from '@/lib/format';
import Icon from '@/components/Icon/Icon';
import { useDismiss } from './useDismiss';
import './NotificationsMenu.css';

export default function NotificationsMenu({ user }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const location = useLocation();
  const ref = useDismiss(open, setOpen);

  // Refresh on every page change and whenever the menu opens
  useEffect(() => {
    let active = true;
    notificationsService.getMine(user.id).then((n) => active && setItems(n));
    return () => {
      active = false;
    };
  }, [user.id, location.pathname, open]);

  const unread = items.filter((n) => !n.read).length;

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next && unread) notificationsService.markAllRead(user.id);
  };

  return (
    <div className="header-popover" ref={ref}>
      <button
        type="button"
        className="btn btn-link text-dark p-2 position-relative"
        aria-expanded={open}
        aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'}
        onClick={toggle}
      >
        <Icon name="bell" size={24} />
        {unread > 0 && (
          <span className="notif-count" aria-hidden="true">
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div className="header-menu notif-menu">
          <h2 className="h6 px-2 pt-2">Notifications</h2>
          {items.length === 0 && <p className="px-2 text-muted">You have no notifications.</p>}
          <ul className="notif-list">
            {items.slice(0, 8).map((n) => (
              <li key={n.id}>
                <Link to={n.link} className="notif-item" onClick={() => setOpen(false)}>
                  {!n.read && (
                    <span className="unread-dot">
                      <span className="visually-hidden">Unread: </span>
                    </span>
                  )}
                  <span>
                    {n.text}
                    <span className="d-block small text-muted">{timeAgo(n.date)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
