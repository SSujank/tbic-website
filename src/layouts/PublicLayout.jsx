import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

// Every page: top bar, header, page content, footer.
export default function PublicLayout() {
  const { pathname } = useLocation();
  // Start each new page at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <SiteHeader />
      <main id="main" tabIndex="-1" className="flex-grow-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
