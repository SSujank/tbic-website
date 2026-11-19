// Owner: Yaduraj. Basic version so the app runs - restyle to match the prototype.
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { to: '/about', label: 'About' },
  { to: '/events', label: 'Events' },
  { to: '/news', label: 'News' },
  { to: '/resources', label: 'Resources' },
  { to: '/get-involved', label: 'Get involved' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const { isLoggedIn, role, logout } = useAuth();
  return (
    <header className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          TBIC
        </Link>
        <ul className="navbar-nav me-auto flex-row flex-wrap gap-2">
          {navLinks.map((l) => (
            <li className="nav-item" key={l.to}>
              <NavLink className="nav-link" to={l.to}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="d-flex gap-2">
          <Link className="btn btn-secondary" to="/donate">
            Donate
          </Link>
          {isLoggedIn ? (
            <>
              <Link
                className="btn btn-outline-light"
                to={role === 'admin' ? '/admin' : '/dashboard'}
              >
                {role === 'admin' ? 'Admin' : 'My account'}
              </Link>
              <button className="btn btn-outline-light" onClick={logout}>
                Log out
              </button>
            </>
          ) : (
            <Link className="btn btn-outline-light" to="/login">
              Log in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
