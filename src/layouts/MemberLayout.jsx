import { NavLink, Outlet } from 'react-router-dom';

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
      <nav aria-label="Member area" className="mb-4">
        <ul className="nav nav-pills gap-2 flex-wrap">
          {LINKS.map((l) => (
            <li className="nav-item" key={l.to}>
              <NavLink to={l.to} end={l.end} className="nav-link rounded-pill border">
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
