// Volunteer Expression of Interest form — same fields as the current TBIC website.
// Sends to the admin "Enquiries" inbox with topic "Volunteering".
import { useState } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { contactService } from '@/features/contact/contactService';
import { ErrorAlert, Field, fieldProps, SuccessAlert } from '@/components/ui';
import { focusFirstError, isEmail, required, validate } from '@/components/ui/validation';
import './VolunteerForm.css';

const STATES = ['ACT', 'NSW', 'NT', 'QLD', 'SA', 'TAS', 'VIC', 'WA'];
const EMPLOYMENT = ['Employed full time', 'Employed part time', 'Student', 'Retired', 'Not currently employed', 'Prefer not to say'];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function VolunteerForm() {
  const { user } = useAuth();
  const [first, ...rest] = (user?.name || '').split(' ');
  const [v, setV] = useState({
    firstName: first || '',
    lastName: rest.join(' '),
    email: user?.email || '',
    suburb: '',
    state: 'NSW',
    postcode: '',
    skills: '',
    reasons: '',
    employment: '',
    days: [],
    hours: '',
    location: '',
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState('');

  const onChange = (e) => setV({ ...v, [e.target.name]: e.target.value });
  const toggleDay = (d) => setV({ ...v, days: v.days.includes(d) ? v.days.filter((x) => x !== d) : [...v.days, d] });

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(v, {
      firstName: [required('Please enter your first name.')],
      lastName: [required('Please enter your last name.')],
      email: [required('Please enter your email.'), [isEmail, 'Please enter a valid email address.']],
      postcode: [[(x) => x === '' || /^\d{4}$/.test(x), 'Post code should be 4 numbers.']],
      reasons: [required('Please tell us a little about why you would like to volunteer.')],
    });
    setErrors(errs);
    focusFirstError(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    try {
      const message = [
        `Location: ${[v.suburb, v.state, v.postcode].filter(Boolean).join(' ')}`,
        `Skills: ${v.skills || '—'}`,
        `Reasons: ${v.reasons}`,
        `Employment: ${v.employment || '—'}`,
        `Preferred days: ${v.days.join(', ') || '—'}`,
        `Preferred hours: ${v.hours || '—'}`,
        `Preferred location: ${v.location || '—'}`,
      ].join('\n');
      await contactService.send({ name: `${v.firstName} ${v.lastName}`, email: v.email, topic: 'Volunteering', message });
      setSent(true);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (sent)
    return (
      <SuccessAlert>
        <strong>Thank you, {v.firstName}!</strong> We've received your expression of interest and will be in touch soon.
      </SuccessAlert>
    );

  return (
    <form className="volunteer-form" onSubmit={onSubmit} noValidate>
      {serverError && <ErrorAlert message={serverError} />}
      <fieldset>
        <legend>Your details</legend>
        <div className="row g-3">
          <div className="col-sm-6">
            <Field id="firstName" label="First name (required)" error={errors.firstName} className="">
              <input {...fieldProps('firstName', errors)} className="form-control" autoComplete="given-name" value={v.firstName} onChange={onChange} />
            </Field>
          </div>
          <div className="col-sm-6">
            <Field id="lastName" label="Last name (required)" error={errors.lastName} className="">
              <input {...fieldProps('lastName', errors)} className="form-control" autoComplete="family-name" value={v.lastName} onChange={onChange} />
            </Field>
          </div>
          <div className="col-12">
            <Field id="email" label="Email (required)" error={errors.email} className="">
              <input {...fieldProps('email', errors)} type="email" className="form-control" autoComplete="email" value={v.email} onChange={onChange} />
            </Field>
          </div>
          <div className="col-sm-5">
            <Field id="suburb" label="Suburb" error={errors.suburb} className="">
              <input {...fieldProps('suburb', errors)} className="form-control" autoComplete="address-level2" value={v.suburb} onChange={onChange} />
            </Field>
          </div>
          <div className="col-sm-3">
            <Field id="state" label="State" error={errors.state} className="">
              <select {...fieldProps('state', errors)} className="form-select" value={v.state} onChange={onChange}>
                {STATES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
          </div>
          <div className="col-sm-4">
            <Field id="postcode" label="Post code" error={errors.postcode} className="">
              <input {...fieldProps('postcode', errors)} className="form-control" inputMode="numeric" autoComplete="postal-code" maxLength={4} value={v.postcode} onChange={onChange} />
            </Field>
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend>About you</legend>
        <Field id="skills" label="Skills or experience you'd like to share" hint="For example: event help, admin, social media, driving, lived experience." error={errors.skills}>
          <textarea {...fieldProps('skills', errors)} className="form-control" rows={3} value={v.skills} onChange={onChange} />
        </Field>
        <Field id="reasons" label="Why would you like to volunteer? (required)" error={errors.reasons}>
          <textarea {...fieldProps('reasons', errors)} className="form-control" rows={3} value={v.reasons} onChange={onChange} />
        </Field>
        <Field id="employment" label="Employment status" error={errors.employment}>
          <select {...fieldProps('employment', errors)} className="form-select" value={v.employment} onChange={onChange}>
            <option value="">Choose one</option>
            {EMPLOYMENT.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </Field>
      </fieldset>

      <fieldset>
        <legend>When and where you can help</legend>
        <div className="mb-3">
          <span className="form-label field-label d-block" id="days-label">Preferred days</span>
          <div className="volunteer-days" role="group" aria-labelledby="days-label">
            {DAYS.map((d) => (
              <label key={d} className="volunteer-day">
                <input type="checkbox" checked={v.days.includes(d)} onChange={() => toggleDay(d)} />
                <span>{d}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="row g-3">
          <div className="col-sm-6">
            <Field id="hours" label="Preferred hours" hint="e.g. mornings, 9am–1pm" className="">
              <input {...fieldProps('hours', errors)} className="form-control" value={v.hours} onChange={onChange} />
            </Field>
          </div>
          <div className="col-sm-6">
            <Field id="location" label="Preferred location" hint="e.g. Sydney CBD, Western Sydney, online" className="">
              <input {...fieldProps('location', errors)} className="form-control" value={v.location} onChange={onChange} />
            </Field>
          </div>
        </div>
      </fieldset>

      <button type="submit" className="btn btn-primary btn-lg mt-3" disabled={busy}>
        {busy ? 'Sending…' : 'Submit expression of interest'}
      </button>
    </form>
  );
}
