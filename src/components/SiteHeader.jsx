import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { notificationsService } from '../services/notificationsService';
import { initials, timeAgo } from '../services/format';
import TextSizeControl from './TextSizeControl';
import Icon from './Icon';

export const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/what-is-a-brain-injury', label: 'What Is A Brain Injury' },
  { to: '/events', label: 'Events' },
  { to: '/workshops', label: 'Workshops' },
  { to: '/resources', label: 'Resources' },
  { to: '/get-involved', label: 'Get Involved' },
  { to: '/news', label: 'Latest News' },
];

// Closes a pop-up menu when clicking outside it or pressing Escape
function useDismiss(open, setOpen) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, setOpen]);
  return ref;
}

function NotificationsMenu({ user }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const location = useLocation();
  const ref = useDismiss(open, setOpen);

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
    <div className="position-relative" ref={ref}>
      <button
        type="button"
        className="btn btn-link text-dark p-2 position-relative"
        aria-expanded={open}
        aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'}
        onClick={toggle}
      >
        <Icon name="bell" size={24} />
        {unread > 0 && (
          <span className="notif-dot" aria-hidden="true">
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div className="tbic-menu p-2" style={{ width: '22rem', maxWidth: '90vw' }}>
          <h2 className="h6 px-2 pt-2">Notifications</h2>
          {items.length === 0 && <p className="px-2 text-muted">You have no notifications.</p>}
          <ul className="list-unstyled mb-0" style={{ maxHeight: '22rem', overflowY: 'auto' }}>
            {items.slice(0, 8).map((n) => (
              <li key={n.id}>
                <Link
                  to={n.link}
                  className="d-block px-2 py-2 rounded text-decoration-none text-body"
                  onClick={() => setOpen(false)}
                >
                  <span className="d-flex gap-2">
                    {!n.read && (
                      <span
                        className="mt-2 rounded-circle bg-secondary flex-shrink-0"
                        style={{ width: 8, height: 8 }}
                      >
                        <span className="visually-hidden">Unread: </span>
                      </span>
                    )}
                    <span>
                      {n.text}
                      <span className="d-block small text-muted">{timeAgo(n.date)}</span>
                    </span>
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

function AccountMenu({ user, logout }) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, setOpen);
  const navigate = useNavigate();
  const close = () => setOpen(false);
  const isAdmin = user.role === 'admin';

  return (
    <div className="position-relative" ref={ref}>
      <button
        type="button"
        className="btn btn-link p-0 text-decoration-none d-flex align-items-center gap-2"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(!open)}
      >
        <span className="avatar" aria-hidden="true">
          {initials(user.name)}
        </span>
        <span className="visually-hidden">Account menu for {user.name}</span>
      </button>
      {open && (
        <div className="tbic-menu p-2">
          <div className="px-3 py-2 border-bottom mb-2">
            <div className="fw-bold">{user.name}</div>
            <div className="small text-muted">{isAdmin ? 'Administrator' : 'Member'}</div>
          </div>
          <nav aria-label="Account">
            {isAdmin && (
              <Link className="dropdown-item rounded px-3 py-2" to="/admin" onClick={close}>
                Admin console
              </Link>
            )}
            <Link className="dropdown-item rounded px-3 py-2" to="/dashboard" onClick={close}>
              My dashboard
            </Link>
            <Link
              className="dropdown-item rounded px-3 py-2"
              to="/dashboard/events"
              onClick={close}
            >
              My events
            </Link>
            <Link
              className="dropdown-item rounded px-3 py-2"
              to="/dashboard/messages"
              onClick={close}
            >
              Messages
            </Link>
            <Link className="dropdown-item rounded px-3 py-2" to="/community" onClick={close}>
              Community forum
            </Link>
            <Link
              className="dropdown-item rounded px-3 py-2"
              to="/dashboard/profile"
              onClick={close}
            >
              My profile
            </Link>
            <button
              type="button"
              className="dropdown-item rounded px-3 py-2 text-danger"
              onClick={() => {
                close();
                logout();
                navigate('/');
              }}
            >
              Log out
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}

export default function SiteHeader() {
  const { user, isLoggedIn, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu after navigating
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <a
        href="#main"
        className="visually-hidden-focusable btn btn-secondary position-absolute m-2"
        style={{ zIndex: 2000 }}
      >
        Skip to main content
      </a>
      <div className="tbic-topbar py-1">
        <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span className="fw-semibold">Reach. Connect. Support.</span>
          <div className="d-flex flex-wrap align-items-center gap-3">
            <TextSizeControl />
            <a href="tel:0493110693" className="text-decoration-none d-none d-md-inline">
              <Icon name="phone" size={16} /> 0493 110 693
            </a>
            <a href="mailto:info@tbic.org.au" className="text-decoration-none d-none d-md-inline">
              <Icon name="mail" size={16} /> info@tbic.org.au
            </a>
          </div>
        </div>
      </div>

      <header className="tbic-header sticky-top">
        <div className="container py-2 d-flex align-items-center gap-2 gap-md-3">
          <Link to="/" className="tbic-brand d-flex align-items-center gap-2 me-auto me-xxl-2">
            <span className="tbic-logo" aria-hidden="true">
              TBIC
            </span>
            <span className="text-nowrap">
              The Brain Injury<span className="d-none d-sm-inline"> Community</span>
            </span>
          </Link>

          <nav className="d-none d-xxl-flex flex-grow-1 justify-content-center" aria-label="Main">
            <ul className="nav flex-nowrap">
              {NAV.filter((n) => n.to !== '/').map((n) => (
                <li className="nav-item" key={n.to}>
                  <NavLink to={n.to} end={n.end} className="nav-link text-nowrap">
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="d-flex align-items-center gap-1 gap-sm-2">
            <Link
              to="/search"
              className="btn btn-link text-dark p-2 d-none d-sm-inline-flex"
              aria-label="Search the site"
            >
              <Icon name="search" size={22} />
            </Link>
            <Link
              to="/donate"
              className="btn btn-secondary d-none d-sm-inline-flex align-items-center"
            >
              Donate
            </Link>
            {isLoggedIn ? (
              <>
                <NotificationsMenu user={user} />
                <AccountMenu user={user} logout={logout} />
              </>
            ) : (
              <Link to="/login" className="btn btn-outline-primary text-nowrap px-3">
                <span className="d-none d-sm-inline">Member </span>Login
              </Link>
            )}
            <button
              type="button"
              className="btn btn-outline-dark d-xxl-none ms-1 px-2"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
              <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" className="d-xxl-none border-top bg-white" aria-label="Main">
            <ul className="nav flex-column container py-2">
              {NAV.map((n) => (
                <li className="nav-item" key={n.to}>
                  <NavLink to={n.to} end={n.end} className="nav-link fs-5 py-2">
                    {n.label}
                  </NavLink>
                </li>
              ))}
              <li className="nav-item d-sm-none">
                <NavLink to="/search" className="nav-link fs-5 py-2">
                  Search
                </NavLink>
              </li>
              <li className="nav-item d-sm-none py-2">
                <Link to="/donate" className="btn btn-secondary w-100">
                  Donate
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
