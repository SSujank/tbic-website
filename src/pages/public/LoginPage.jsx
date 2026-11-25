// Login and registration share one page with tabs, as in the prototype (FR-4, FR-7).
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { ErrorAlert, Field, fieldProps, useTitle } from '../../components/ui';
import { focusFirstError, isEmail, required, validate } from '../../components/validation';

function LoginForm() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);
  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values, {
      email: [
        required('Please enter your email address.'),
        [isEmail, 'Please enter a valid email address.'],
      ],
      password: [required('Please enter your password.')],
    });
    setErrors(errs);
    focusFirstError(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    setServerError('');
    try {
      const user = await authService.login(values.email, values.password);
      signIn(user);
      navigate(location.state?.from || (user.role === 'admin' ? '/admin' : '/dashboard'), {
        replace: true,
      });
    } catch (err) {
      setServerError(err.message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      <ErrorAlert message={serverError} />
      <Field id="email" label="Email address" error={errors.email}>
        <input
          type="email"
          autoComplete="email"
          className={`form-control form-control-lg ${errors.email ? 'is-invalid' : ''}`}
          value={values.email}
          onChange={onChange}
          {...fieldProps('email', errors)}
        />
      </Field>
      <Field id="password" label="Password" error={errors.password} className="mb-2">
        <input
          type="password"
          autoComplete="current-password"
          className={`form-control form-control-lg ${errors.password ? 'is-invalid' : ''}`}
          value={values.password}
          onChange={onChange}
          {...fieldProps('password', errors)}
        />
      </Field>
      <Link to="/forgot-password" className="fw-semibold d-inline-block mb-3">
        Forgot your password?
      </Link>
      <button type="submit" className="btn btn-secondary btn-lg w-100" disabled={busy}>
        {busy ? 'Logging in…' : 'Log in'}
      </button>
      <div className="alert alert-light border small mt-4 mb-0">
        <strong>Demo accounts</strong> (password <code>password123</code>)
        <br />
        Member: member@test.com · Admin: admin@test.com
      </div>
    </form>
  );
}

function RegisterForm() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    suburb: '',
    password: '',
    confirm: '',
    agree: false,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);
  const onChange = (e) => {
    const { name, type, checked, value } = e.target;
    setValues({ ...values, [name]: type === 'checkbox' ? checked : value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values, {
      name: [required('Please enter your full name.')],
      email: [
        required('Please enter your email address.'),
        [isEmail, 'Please enter a valid email address.'],
      ],
      password: [
        required('Please create a password.'),
        [(v) => v.length >= 8, 'Use at least 8 characters.'],
        [(v) => /\d/.test(v) && /[a-z]/i.test(v), 'Use at least one letter and one number.'],
      ],
      confirm: [[(v, all) => v === all.password, "The passwords don't match."]],
      agree: [[(v) => v === true, 'Please agree to the privacy policy to continue.']],
    });
    setErrors(errs);
    focusFirstError(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    setServerError('');
    try {
      const user = await authService.register(values);
      signIn(user);
      navigate('/dashboard', { replace: true, state: { welcome: true } });
    } catch (err) {
      setServerError(err.message);
      setBusy(false);
    }
  };

  const input = (id, label, props = {}, hint) => (
    <Field id={id} label={label} error={errors[id]} hint={hint}>
      <input
        className={`form-control ${errors[id] ? 'is-invalid' : ''}`}
        value={values[id]}
        onChange={onChange}
        {...fieldProps(id, errors)}
        {...props}
      />
    </Field>
  );

  return (
    <form onSubmit={onSubmit} noValidate>
      <ErrorAlert message={serverError} />
      {input('name', 'Full name', { autoComplete: 'name' })}
      {input('email', 'Email address', { type: 'email', autoComplete: 'email' })}
      <div className="row">
        <div className="col-sm-6">
          {input('phone', 'Phone (optional)', { type: 'tel', autoComplete: 'tel' })}
        </div>
        <div className="col-sm-6">
          {input('suburb', 'Suburb (optional)', { autoComplete: 'address-level2' })}
        </div>
      </div>
      {input(
        'password',
        'Create a password',
        { type: 'password', autoComplete: 'new-password' },
        'At least 8 characters, with a letter and a number.',
      )}
      {input('confirm', 'Type the password again', {
        type: 'password',
        autoComplete: 'new-password',
      })}
      <div className="form-check mb-3">
        <input
          id="agree"
          name="agree"
          type="checkbox"
          className={`form-check-input ${errors.agree ? 'is-invalid' : ''}`}
          checked={values.agree}
          onChange={onChange}
          aria-describedby={errors.agree ? 'agree-error' : undefined}
        />
        <label htmlFor="agree" className="form-check-label">
          I agree to TBIC's{' '}
          <Link to="/privacy" target="_blank">
            privacy policy<span className="visually-hidden"> (opens in a new tab)</span>
          </Link>
        </label>
        {errors.agree && (
          <div id="agree-error" className="invalid-feedback d-block">
            {errors.agree}
          </div>
        )}
      </div>
      <button type="submit" className="btn btn-secondary btn-lg w-100" disabled={busy}>
        {busy ? 'Creating your account…' : 'Create my free account'}
      </button>
    </form>
  );
}

export default function LoginPage({ initialTab = 'login' }) {
  const [tab, setTab] = useState(initialTab);
  useTitle(tab === 'login' ? 'Log in' : 'Create an account');

  return (
    <div className="container py-5" style={{ maxWidth: '62rem' }}>
      <span className="eyebrow">Member Access</span>
      <h1>Login or create your free member account</h1>
      <p className="fs-5 text-muted mb-4" style={{ maxWidth: '40rem' }}>
        Visitors can browse public content freely — registering unlocks event booking, messaging,
        saved resources and your personal dashboard.
      </p>
      <div className="card overflow-hidden">
        <div className="row g-0">
          <div className="col-lg-5 panel-dark rounded-0 p-4 p-md-5">
            <h2 className="h3">Why become a TBIC member?</h2>
            <ul className="check-list my-4">
              <li>Register for picnics, workshops and events in a few clicks</li>
              <li>Message other members and staff securely</li>
              <li>Save articles and resources to your profile</li>
              <li>Get reminders and updates by email</li>
              <li>Manage your own privacy and contact preferences</li>
            </ul>
            <p className="small mb-0 opacity-75">
              Your information is protected with encrypted passwords and is never shared without
              your consent, in line with the Australian Privacy Principles.
            </p>
          </div>
          <div className="col-lg-7 p-4 p-md-5 bg-white">
            <div
              className="d-flex border-bottom mb-4"
              role="tablist"
              aria-label="Log in or register"
            >
              {[
                ['login', 'Log in'],
                ['register', 'Register'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  id={`tab-${key}`}
                  aria-selected={tab === key}
                  aria-controls={`panel-${key}`}
                  className={`btn rounded-0 border-0 px-3 fw-bold ${tab === key ? 'text-primary' : 'text-muted'}`}
                  style={{
                    borderBottom:
                      tab === key ? '3px solid var(--bs-secondary)' : '3px solid transparent',
                    marginBottom: '-1px',
                  }}
                  onClick={() => setTab(key)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
              {tab === 'login' ? <LoginForm /> : <RegisterForm />}
            </div>
            <p className="text-center mt-4 mb-0">
              {tab === 'login' ? (
                <>
                  New here?{' '}
                  <button
                    type="button"
                    className="btn btn-link p-0 fw-bold align-baseline"
                    style={{ minHeight: 0 }}
                    onClick={() => setTab('register')}
                  >
                    Create a free member account
                  </button>
                </>
              ) : (
                <>
                  Already a member?{' '}
                  <button
                    type="button"
                    className="btn btn-link p-0 fw-bold align-baseline"
                    style={{ minHeight: 0 }}
                    onClick={() => setTab('login')}
                  >
                    Log in
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
