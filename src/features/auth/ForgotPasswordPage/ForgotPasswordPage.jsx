import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '@/features/auth/authService';
import { Field, useTitle } from '@/components/ui';
import { isEmail } from '@/components/ui/validation';
import './ForgotPasswordPage.css';

export default function ForgotPasswordPage() {
  useTitle('Reset your password');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!isEmail(email)) {
      setError('Please enter a valid email address.');
      document.getElementById('email')?.focus();
      return;
    }
    setError('');
    setBusy(true);
    await authService.requestPasswordReset(email);
    setSent(true);
    setBusy(false);
  };

  return (
    <div className="page-forgot-password container py-5 mw-34">
      <span className="eyebrow">Member Access</span>
      <h1>Reset your password</h1>
      <div className="card p-4 p-md-5 mt-3">
        {sent ? (
          <div role="status">
            <p className="fs-5">
              If an account exists for <strong>{email}</strong>, we've sent a link to reset your
              password. The link can be used once and expires in 1 hour.
            </p>
            <p className="mb-0">Can't see it? Check your junk or spam folder.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <p>
              Enter the email you signed up with and we'll send you a link to choose a new password.
            </p>
            <Field id="email" label="Email address" error={error}>
              <input
                id="email"
                type="email"
                autoComplete="email"
                className={`form-control form-control-lg ${error ? 'is-invalid' : ''}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!error || undefined}
                aria-describedby={error ? 'email-error' : undefined}
              />
            </Field>
            <button type="submit" className="btn btn-secondary btn-lg w-100" disabled={busy}>
              {busy ? 'Sending…' : 'Send reset link'}
            </button>
          </form>
        )}
      </div>
      <p className="mt-4 text-center">
        <Link to="/login">Back to log in</Link>
      </p>
    </div>
  );
}
