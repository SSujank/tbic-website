import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import Icon from '../components/Icon';

const LINKS = [
  { to: '/admin', label: 'Overview', icon: 'home', end: true },
  { to: '/admin/users', label: 'Users & Roles', icon: 'users' },
  { to: '/admin/content', label: 'Content & Resources', icon: 'file' },
  { to: '/admin/events', label: 'Events', icon: 'calendar' },
  { to: '/admin/donations', label: 'Donations', icon: 'heart' },
  { to: '/admin/forum', label: 'Forum Moderation', icon: 'chat' },
  { to: '/admin/enquiries', label: 'Enquiries', icon: 'mail' },
  { to: '/admin/activity', label: 'Activity Log', icon: 'chart' },
];

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="container-fluid px-0">
      <div className="row g-0">
        <div className="col-lg-3 col-xl-2">
          <div className="admin-sidebar h-100 py-3">
            <div className="d-flex justify-content-between align-items-center px-4 mb-2">
              <h2 className="h5 text-white mb-0">Admin Console</h2>
              <button
                type="button"
                className="btn btn-outline-light btn-sm d-lg-none"
                aria-expanded={open}
                aria-controls="admin-nav"
                onClick={() => setOpen(!open)}
              >
                {open ? 'Hide menu' : 'Show menu'}
              </button>
            </div>
            <nav id="admin-nav" aria-label="Admin" className={`${open ? '' : 'd-none'} d-lg-block`}>
              <ul className="nav flex-column">
                {LINKS.map((l) => (
                  <li className="nav-item" key={l.to}>
                    <NavLink
                      to={l.to}
                      end={l.end}
                      className="nav-link d-flex align-items-center gap-2"
                      onClick={() => setOpen(false)}
                    >
                      <Icon name={l.icon} size={18} />
                      {l.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <div className="col-lg-9 col-xl-10 admin-main">
          <div className="p-3 p-md-4 p-xl-5">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
