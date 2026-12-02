// The avatar button and its menu (dashboard, messages, profile, log out).
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Avatar from '@/components/Avatar/Avatar';
import { ACCOUNT_LINKS } from './navLinks';
import { useDismiss } from './useDismiss';

export default function AccountMenu({ user, logout }) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, setOpen);
  const navigate = useNavigate();
  const isAdmin = user.role === 'admin';
  const close = () => setOpen(false);

  return (
    <div className="header-popover" ref={ref}>
      <button
        type="button"
        className="btn btn-link p-0 text-decoration-none"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(!open)}
      >
        <Avatar name={user.name} />
        <span className="visually-hidden">Account menu for {user.name}</span>
      </button>
      {open && (
        <div className="header-menu">
          <div className="header-menu-title">
            <div className="fw-bold">{user.name}</div>
            <div className="small text-muted">{isAdmin ? 'Administrator' : 'Member'}</div>
          </div>
          <nav aria-label="Account">
            {ACCOUNT_LINKS.filter((l) => isAdmin || !l.adminOnly).map((l) => (
              <Link
                key={l.to}
                className="dropdown-item rounded px-3 py-2"
                to={l.to}
                onClick={close}
              >
                {l.label}
              </Link>
            ))}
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
