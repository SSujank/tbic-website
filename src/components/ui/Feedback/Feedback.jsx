// Loading spinner, error/success messages and "nothing here yet" boxes.
import { Link } from 'react-router-dom';
import './Feedback.css';

export function Loading({ label = 'Loading…' }) {
  return (
    <div className="feedback-loading text-muted" role="status">
      <div className="spinner-border spinner-border-sm" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function ErrorAlert({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="alert alert-danger feedback-error" role="alert">
      <span>{message}</span>
      {onRetry && (
        <button type="button" className="btn btn-sm btn-outline-danger" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export function SuccessAlert({ children }) {
  if (!children) return null;
  return (
    <div className="alert alert-success" role="status">
      {children}
    </div>
  );
}

export function EmptyState({ title, text, actionTo, actionLabel }) {
  return (
    <div className="feedback-empty">
      <h2 className="h5">{title}</h2>
      {text && <p className="text-muted mb-3">{text}</p>}
      {actionTo && (
        <Link className="btn btn-primary" to={actionTo}>
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
