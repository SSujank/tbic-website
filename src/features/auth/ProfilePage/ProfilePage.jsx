import { useState } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { authService } from '@/features/auth/authService';
import { formatDate } from '@/lib/format';
import { ErrorAlert, Field, fieldProps, PageHeader, useTitle } from '@/components/ui';
import { focusFirstError, isEmail, required, validate } from '@/components/ui/validation';
import Avatar from '@/components/Avatar/Avatar';
import './ProfilePage.css';

const PREFS = { email: 'Email', sms: 'Text message', phone: 'Phone call' };

function ProfileForm() {
  const { user, signIn } = useAuth();
  const [values, setValues] = useState({
    ...user,
    phone: user.phone || '',
    suburb: user.suburb || '',
    bio: user.bio || '',
    contactPref: user.contactPref || 'email',
    newsletter: user.newsletter ?? true,
    showInDirectory: user.showInDirectory ?? true,
  });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);
  const onChange = (e) => {
    const { name, type, checked, value } = e.target;
    setValues({ ...values, [name]: type === 'checkbox' ? checked : value });
    setSaved(false);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values, {
      name: [required('Please enter your full name.')],
      email: [
        required('Please enter your email address.'),
        [isEmail, 'Please enter a valid email address.'],
      ],
    });
    setErrors(errs);
    focusFirstError(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    setServerError('');
    try {
      const updated = await authService.updateProfile(user.id, {
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        suburb: values.suburb.trim(),
        bio: values.bio.trim(),
        contactPref: values.contactPref,
        newsletter: values.newsletter,
        showInDirectory: values.showInDirectory,
      });
      signIn(updated);
      setSaved(true);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="card p-4" onSubmit={onSubmit} noValidate>
      <h2 className="h5">Your details</h2>
      {saved && (
        <div className="alert alert-success" role="status">
          Your profile has been saved.
        </div>
      )}
      <ErrorAlert message={serverError} />
      <div className="row">
        <div className="col-md-6">
          <Field id="name" label="Full name" error={errors.name}>
            <input
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              value={values.name}
              onChange={onChange}
              autoComplete="name"
              {...fieldProps('name', errors)}
            />
          </Field>
        </div>
        <div className="col-md-6">
          <Field id="email" label="Email" error={errors.email}>
            <input
              type="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              value={values.email}
              onChange={onChange}
              autoComplete="email"
              {...fieldProps('email', errors)}
            />
          </Field>
        </div>
        <div className="col-md-6">
          <Field id="phone" label="Phone">
            <input
              type="tel"
              className="form-control"
              value={values.phone}
              onChange={onChange}
              autoComplete="tel"
              {...fieldProps('phone', errors)}
            />
          </Field>
        </div>
        <div className="col-md-6">
          <Field id="suburb" label="Suburb">
            <input
              className="form-control"
              value={values.suburb}
              onChange={onChange}
              {...fieldProps('suburb', errors)}
            />
          </Field>
        </div>
      </div>
      <Field
        id="bio"
        label="About me (optional)"
        hint="A sentence or two other members can see. Share only what you're comfortable with."
      >
        <textarea
          rows="3"
          className="form-control"
          maxLength={300}
          value={values.bio}
          onChange={onChange}
          {...fieldProps('bio', errors)}
          aria-describedby="bio-hint"
        />
      </Field>

      <h2 className="h5 mt-3">Privacy &amp; contact preferences</h2>
      <Field id="contactPref" label="How should we contact you?">
        <select
          className="form-select"
          value={values.contactPref}
          onChange={onChange}
          {...fieldProps('contactPref', errors)}
        >
          {Object.entries(PREFS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </Field>
      <div className="form-check mb-2">
        <input
          id="newsletter"
          name="newsletter"
          type="checkbox"
          className="form-check-input"
          checked={values.newsletter}
          onChange={onChange}
        />
        <label htmlFor="newsletter" className="form-check-label">
          Send me event updates and news by email
        </label>
      </div>
      <div className="form-check mb-4">
        <input
          id="showInDirectory"
          name="showInDirectory"
          type="checkbox"
          className="form-check-input"
          checked={values.showInDirectory}
          onChange={onChange}
        />
        <label htmlFor="showInDirectory" className="form-check-label">
          Let other members find me to send a message
        </label>
      </div>
      <button type="submit" className="btn btn-primary align-self-start" disabled={busy}>
        {busy ? 'Saving…' : 'Save changes'}
      </button>
    </form>
  );
}

function PasswordForm() {
  const { user } = useAuth();
  const [values, setValues] = useState({ current: '', next: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState('');
  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values, {
      current: [required('Enter your current password.')],
      next: [
        [(v) => v.length >= 8, 'Use at least 8 characters.'],
        [(v) => /\d/.test(v) && /[a-z]/i.test(v), 'Use at least one letter and one number.'],
      ],
      confirm: [[(v, all) => v === all.next, "The new passwords don't match."]],
    });
    setErrors(errs);
    focusFirstError(errs);
    if (Object.keys(errs).length) return;
    setServerError('');
    try {
      await authService.changePassword(user.id, values.current, values.next);
      setDone(true);
      setValues({ current: '', next: '', confirm: '' });
    } catch (err) {
      setServerError(err.message);
    }
  };

  const input = (id, label) => (
    <Field id={id} label={label} error={errors[id]}>
      <input
        type="password"
        className={`form-control ${errors[id] ? 'is-invalid' : ''}`}
        value={values[id]}
        onChange={onChange}
        autoComplete={id === 'current' ? 'current-password' : 'new-password'}
        {...fieldProps(id, errors)}
      />
    </Field>
  );

  return (
    <form className="card p-4" onSubmit={onSubmit} noValidate>
      <h2 className="h5">Change password</h2>
      {done && (
        <div className="alert alert-success" role="status">
          Your password has been changed.
        </div>
      )}
      <ErrorAlert message={serverError} />
      {input('current', 'Current password')}
      {input('next', 'New password')}
      {input('confirm', 'Type the new password again')}
      <button type="submit" className="btn btn-outline-primary align-self-start">
        Change password
      </button>
    </form>
  );
}

export default function ProfilePage() {
  useTitle('My profile');
  const { user } = useAuth();
  return (
    <div className="page-profile">
      <PageHeader
        title="Profile & privacy"
        subtitle="Keep your details up to date and choose how we contact you."
      />
      <div className="row g-4">
        <div className="col-lg-8">
          <ProfileForm />
        </div>
        <div className="col-lg-4 d-grid gap-4 align-content-start">
          <div className="card p-4 text-center">
            <Avatar name={user.name} size="lg" className="mx-auto mb-2" />
            <div className="fw-bold">{user.name}</div>
            <div className="small text-muted">
              {user.role === 'admin' ? 'Administrator' : 'Member'} since{' '}
              {formatDate(user.joined, { month: 'long', year: 'numeric' })}
            </div>
          </div>
          <PasswordForm />
          <div className="card p-4">
            <h2 className="h6">Your data</h2>
            <p className="small mb-0">
              To download or delete your account information, email{' '}
              <a href="mailto:info@tbic.org.au">info@tbic.org.au</a>. We'll respond within 30 days,
              in line with the Australian Privacy Principles.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
