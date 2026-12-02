// A form field: label + input + hint + error message, wired up for screen readers.
import './Field.css';

export function Field({ id, label, error, hint, children, className = 'mb-3' }) {
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id} className="form-label field-label">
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

// Spread onto an <input> inside <Field> so errors are announced: <input {...fieldProps('email', errors)} />
export const fieldProps = (id, errors) => ({
  id,
  name: id,
  'aria-invalid': errors[id] ? true : undefined,
  'aria-describedby': errors[id] ? `${id}-error` : undefined,
});
