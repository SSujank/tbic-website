// Shared UI pieces used across the whole site.
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { formatDate } from '../services/format';

export function Loading({ label = 'Loading…' }) {
  return (
    <div className="d-flex align-items-center gap-2 py-4 text-muted" role="status">
      <div className="spinner-border spinner-border-sm" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function ErrorAlert({ message, onRetry }) {
  if (!message) return null;
  return (
    <div
      className="alert alert-danger d-flex flex-wrap justify-content-between align-items-center gap-2"
      role="alert"
    >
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
    <div className="text-center border rounded-4 p-4 p-md-5 bg-white">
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

// Label + input + hint + error, wired up for screen readers
export function Field({ id, label, error, hint, children, className = 'mb-3' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="form-label fw-semibold">
        {label}
      </label>
      {children}
      {hint && !error && (
        <div id={`${id}-hint`} className="form-text">
          {hint}
        </div>
      )}
      {error && (
        <div id={`${id}-error`} className="invalid-feedback d-block">
          {error}
        </div>
      )}
    </div>
  );
}

// Props for an <input> inside <Field> so errors are announced
export const fieldProps = (id, errors) => ({
  id,
  name: id,
  'aria-invalid': errors[id] ? true : undefined,
  'aria-describedby': errors[id] ? `${id}-error` : undefined,
});

export function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="h2 mb-1">{title}</h1>
        {subtitle && <p className="text-muted mb-0">{subtitle}</p>}
      </div>
      {children && <div className="d-flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export function StatusBadge({ status, children }) {
  return (
    <span className={`status-badge ${status}`}>
      {children || status[0].toUpperCase() + status.slice(1)}
    </span>
  );
}

export function DateBlock({ date }) {
  return (
    <div className="date-block" aria-hidden="true">
      <div className="m">{formatDate(date, { month: 'short' })}</div>
      <div className="d">{formatDate(date, { day: 'numeric' })}</div>
    </div>
  );
}

// Sets the browser tab title for each page (helps screen-reader and tab users)
export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | The Brain Injury Community` : 'The Brain Injury Community';
  }, [title]);
}

// Renders article text: blank lines = paragraphs, "## " = sub-heading
export function RichText({ text }) {
  return (
    <div className="article-body">
      {text
        .split(/\n\n+/)
        .map((block, i) =>
          block.startsWith('## ') ? <h2 key={i}>{block.slice(3)}</h2> : <p key={i}>{block}</p>,
        )}
    </div>
  );
}
