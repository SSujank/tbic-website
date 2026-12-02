// Contact / volunteer enquiry form (FR-6). Sends to the admin "Enquiries" inbox.
import { useState } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { contactService } from '@/features/contact/contactService';
import { ErrorAlert, Field, fieldProps } from '@/components/ui';
import { focusFirstError, isEmail, required, validate } from '@/components/ui/validation';
import './ContactForm.css';

export const TOPICS = [
  'General enquiry',
  'Membership',
  'Events',
  'Workshops',
  'Volunteering',
  'Donations',
  'Website feedback',
];

export default function ContactForm({
  defaultTopic = 'General enquiry',
  submitLabel = 'Send message',
  extra,
}) {
  const { user } = useAuth();
  const [values, setValues] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    topic: TOPICS.includes(defaultTopic) ? defaultTopic : 'General enquiry',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState('');

  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values, {
      name: [required('Please enter your name.')],
      email: [
        required('Please enter your email so we can reply.'),
        [isEmail, 'Please enter a valid email address.'],
      ],
      message: [
        required('Please type your message.'),
        [(v) => v.trim().length >= 10, 'Please write a little more (at least 10 characters).'],
      ],
    });
    setErrors(errs);
    focusFirstError(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    try {
      await contactService.send(values);
      setSent(true);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (sent)
    return (
      <div className="alert alert-success contact-form-success" role="status">
        <h2 className="h5">Thank you, {values.name.split(' ')[0]}!</h2>
        <p className="mb-0">
          We've received your message and will reply to {values.email} within 2 business days.
        </p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate>
      <ErrorAlert message={serverError} />
      <div className="row">
        <div className="col-md-6">
          <Field id="name" label="Your name" error={errors.name}>
            <input
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              autoComplete="name"
              value={values.name}
              onChange={onChange}
              {...fieldProps('name', errors)}
            />
          </Field>
        </div>
        <div className="col-md-6">
          <Field id="email" label="Email" error={errors.email}>
            <input
              type="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              autoComplete="email"
              value={values.email}
              onChange={onChange}
              {...fieldProps('email', errors)}
            />
          </Field>
        </div>
        <div className="col-md-6">
          <Field id="phone" label="Phone (optional)">
            <input
              type="tel"
              className="form-control"
              autoComplete="tel"
              value={values.phone}
              onChange={onChange}
              {...fieldProps('phone', errors)}
            />
          </Field>
        </div>
        <div className="col-md-6">
          <Field id="topic" label="What is it about?">
            <select
              className="form-select"
              value={values.topic}
              onChange={onChange}
              {...fieldProps('topic', errors)}
            >
              {TOPICS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>
        </div>
      </div>
      {extra}
      <Field id="message" label="Your message" error={errors.message}>
        <textarea
          rows="5"
          className={`form-control ${errors.message ? 'is-invalid' : ''}`}
          value={values.message}
          onChange={onChange}
          {...fieldProps('message', errors)}
        />
      </Field>
      <button type="submit" className="btn btn-primary btn-lg" disabled={busy}>
        {busy ? 'Sending…' : submitLabel}
      </button>
    </form>
  );
}
