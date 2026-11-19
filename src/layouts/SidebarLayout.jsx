// Owner: Sujan. Shared shell for the Member and Admin areas.
import { NavLink, Outlet } from 'react-router-dom';
import Header from '../components/Header';

export default function SidebarLayout({ title, links }) {
  return (
    <div className="d-flex flex-column min-vh-100">
      <a href="#main" className="visually-hidden-focusable">
        Skip to main content
      </a>
      <Header />
      <div className="container-fluid flex-grow-1 d-flex flex-column">
        <div className="row flex-grow-1">
          <nav className="col-md-3 col-lg-2 bg-light border-end py-3" aria-label={title}>
            <h2 className="h6 text-uppercase text-muted px-2">{title}</h2>
            <ul className="nav nav-pills flex-column">
              {links.map((l) => (
                <li className="nav-item" key={l.to}>
                  <NavLink to={l.to} end={l.end} className="nav-link">
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <main id="main" className="col-md-9 col-lg-10 py-4">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
