// If a page crashes, show a friendly message instead of a blank screen.
// The header and footer stay, so people can still get around the site.
import { Component } from 'react';
import './ErrorBoundary.css';

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Later: send this to an error-monitoring service
    console.error('Page error:', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="error-boundary container" role="alert">
        <span className="eyebrow">Something went wrong</span>
        <h1>Sorry, this page didn't load properly</h1>
        <p className="fs-5">
          Please try again. If it keeps happening, call us on{' '}
          <a href="tel:0493110693">0493 110 693</a> or email{' '}
          <a href="mailto:info@tbic.org.au">info@tbic.org.au</a>.
        </p>
        <div className="error-boundary-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Try again
          </button>
          <a href="/" className="btn btn-outline-primary">
            Go to the home page
          </a>
        </div>
      </div>
    );
  }
}
