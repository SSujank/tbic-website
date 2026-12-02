import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from '@/components/SiteHeader/SiteHeader';
import SiteFooter from '@/components/SiteFooter/SiteFooter';
import ErrorBoundary from '@/app/ErrorBoundary/ErrorBoundary';
import { Loading } from '@/components/ui';
import { useReveal } from '@/lib/useReveal';
import './PublicLayout.css';

// Every page: top bar, header, page content, footer.
export default function PublicLayout() {
  const { pathname } = useLocation();
  // Start each new page at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useReveal(pathname);

  return (
    <div className="public-layout">
      <SiteHeader />
      <main id="main" tabIndex="-1" className="public-layout-main">
        {/* key resets the error screen when you go to another page */}
        <ErrorBoundary key={pathname}>
          <Suspense
            fallback={
              <div className="container py-5">
                <Loading label="Loading page…" />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <SiteFooter />
    </div>
  );
}
