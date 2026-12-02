import { NavLink, Outlet } from 'react-router-dom';
import './MemberLayout.css';

const LINKS = [
  { to: '/dashboard', label: 'Dashboard', end: true },
  { to: '/dashboard/events', label: 'My events' },
  { to: '/dashboard/saved', label: 'Saved resources' },
  { to: '/dashboard/messages', label: 'Messages' },
  { to: '/dashboard/donations', label: 'My donations' },
  { to: '/dashboard/profile', label: 'Profile & privacy' },
];

// Member area: a simple row of tabs above the page (no deep menus, per the design report).
export default function MemberLayout() {
  return (
    <div className="container py-4 py-md-5">
      <nav aria-label="Member area" className="member-nav">
        <ul className="nav nav-pills">
          {LINKS.map((l) => (
            <li className="nav-item" key={l.to}>
              <NavLink to={l.to} end={l.end} className="nav-link">
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <Outlet />
    </div>
  );
}
