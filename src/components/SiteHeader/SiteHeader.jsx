// Top bar (tagline, text size, phone, email) + main header (logo, menu, donate, account).
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import Icon from '@/components/Icon/Icon';
import Logo from '@/components/Logo/Logo';
import TextSizeControl from './TextSizeControl';
import NotificationsMenu from './NotificationsMenu';
import AccountMenu from './AccountMenu';
import { NAV } from './navLinks';
import './SiteHeader.css';

export default function SiteHeader() {
  const { user, isLoggedIn, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  // Header gets a shadow once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu after navigating
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <a href="#main" className="skip-link visually-hidden-focusable btn btn-secondary">
        Skip to main content
      </a>

      <div className="site-topbar">
        <div className="container site-topbar-inner">
          <span className="site-topbar-tag">
            <span className="site-topbar-dot" aria-hidden="true" />
            Reach. Connect. Support.
          </span>
          <div className="site-topbar-links">
            <TextSizeControl />
            <a href="tel:0493110693" className="d-none d-md-inline">
              <Icon name="phone" size={16} /> 0493 110 693
            </a>
            <a href="mailto:info@tbic.org.au" className="d-none d-md-inline">
              <Icon name="mail" size={16} /> info@tbic.org.au
            </a>
          </div>
        </div>
      </div>

      <header className={`site-header sticky-top${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container site-header-inner">
          <Link to="/" className="site-brand">
            <Logo />
            <span className="visually-hidden">The Brain Injury Community – home</span>
          </Link>

          <nav className="site-nav d-none d-xl-flex" aria-label="Main">
            <ul className="nav flex-nowrap">
              {NAV.filter((n) => n.to !== '/').map((n) => (
                <li className="nav-item" key={n.to}>
                  <NavLink to={n.to} end={n.end} className="nav-link">
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header-actions">
            <Link
              to="/search"
              className="site-icon-btn d-none d-sm-inline-flex"
              aria-label="Search the site"
            >
              <Icon name="search" size={22} />
            </Link>
            <Link
              to="/donate"
              className="btn btn-secondary site-donate d-none d-sm-inline-flex align-items-center"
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
                <span className="d-none d-sm-inline d-xl-none d-xxl-inline">Member </span>Login
              </Link>
            )}
            <button
              type="button"
              className="site-menu-btn d-xl-none"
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
          <nav id="mobile-nav" className="mobile-nav d-xl-none" aria-label="Main">
            <ul className="nav flex-column container py-2">
              {NAV.map((n) => (
                <li className="nav-item" key={n.to}>
                  <NavLink to={n.to} end={n.end} className="nav-link">
                    {n.label}
                  </NavLink>
                </li>
              ))}
              <li className="nav-item">
                <NavLink to="/research" className="nav-link">
                  Be a part of the research of Brain Injury
                </NavLink>
              </li>
              <li className="nav-item d-sm-none">
                <NavLink to="/search" className="nav-link">
                  Search
                </NavLink>
              </li>
              <li className="nav-item py-3">
                <Link to="/donate" className="btn btn-light-pill">
                  Make a Donation
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
