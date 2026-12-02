import { Link } from 'react-router-dom';
import { useTitle } from '@/components/ui';
import './NotFoundPage.css';

export default function NotFoundPage() {
  useTitle('Page not found');
  return (
    <div className="page-not-found container py-5 text-center mw-40">
      <span className="eyebrow">Error 404</span>
      <h1>Sorry, we can't find that page</h1>
      <p className="fs-5 text-muted">
        It may have moved, or the link may be wrong. Try one of these instead:
      </p>
      <div className="d-flex flex-wrap gap-2 justify-content-center">
        <Link to="/" className="btn btn-primary">
          Home
        </Link>
        <Link to="/events" className="btn btn-outline-primary">
          Events
        </Link>
        <Link to="/search" className="btn btn-outline-primary">
          Search
        </Link>
        <Link to="/contact" className="btn btn-outline-primary">
          Contact us
        </Link>
      </div>
    </div>
  );
}
