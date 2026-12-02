import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { eventsService } from '@/features/events/eventsService';
import { todayISO } from '@/lib/format';
import { ErrorAlert, Field, fieldProps, Loading, useTitle } from '@/components/ui';
import { focusFirstError, required, validate } from '@/components/ui/validation';
import './AdminEventFormPage.css';

const EMPTY = {
  title: '',
  type: 'Picnic',
  date: '',
  start: '11:00',
  end: '14:00',
  venue: '',
  address: '',
  online: false,
  capacity: 50,
  cost: 5,
  description: '',
};
const TYPES = ['Picnic', 'Workshop', 'Online', 'Social', 'Fundraiser'];

export default function AdminEventFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { user } = useAuth();
  const [values, setValues] = useState(EMPTY);
  const [loading, setLoading] = useState(isEdit);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);
  useTitle(isEdit ? 'Edit event' : 'New event');

  useEffect(() => {
    if (!isEdit) return;
    eventsService
      .getById(id)
      .then(setValues)
      .catch((e) => setServerError(e.message))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const onChange = (e) => {
    const { name, type, checked, value } = e.target;
    setValues({ ...values, [name]: type === 'checkbox' ? checked : value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values, {
      title: [required('Please give the event a title.')],
      date: [
        required('Please choose a date.'),
        [(v) => isEdit || v >= todayISO(), 'New events must be today or later.'],
      ],
      start: [required('Please choose a start time.')],
      end: [[(v, all) => !v || v > all.start, 'The end time must be after the start time.']],
      venue: [required('Please add a venue, or "Online".')],
      capacity: [
        [(v) => Number(v) >= 1 && Number(v) <= 1000, 'Capacity must be between 1 and 1000.'],
      ],
      description: [
        required('Please add a description.'),
        [
          (v) => v.trim().length >= 30,
          'Please write at least 30 characters so members know what to expect.',
        ],
      ],
    });
    if (isEdit && Number(values.capacity) < (values.taken || 0))
      errs.capacity = `${values.taken} places are already taken — capacity can't be lower than that.`;
    setErrors(errs);
    focusFirstError(errs);
    if (Object.keys(errs).length) return;
    setSaving(true);
    // eslint-disable-next-line no-unused-vars
    const { taken, spotsLeft, waitlistCount, ...event } = values;
    const saved = await eventsService.save(event, user.name);
    navigate('/admin/events', { state: { saved: saved.title } });
  };

  if (loading) return <Loading />;
  const input = (name, label, props = {}, hint) => (
    <Field id={name} label={label} error={errors[name]} hint={hint}>
      <input
        className={`form-control ${errors[name] ? 'is-invalid' : ''}`}
        value={values[name]}
        onChange={onChange}
        {...fieldProps(name, errors)}
        {...props}
      />
    </Field>
  );

  return (
    <div className="page-admin-event-form mw-52">
      <Link to="/admin/events" className="d-inline-block mb-3">
        ← All events
      </Link>
      <h1 className="h2">{isEdit ? 'Edit event' : 'New event'}</h1>
      <ErrorAlert message={serverError} />
      <form className="card p-4" onSubmit={onSubmit} noValidate>
        {input('title', 'Event title')}
        <div className="row">
          <div className="col-md-4">
            <Field id="type" label="Type">
              <select
                className="form-select"
                value={values.type}
                onChange={onChange}
                {...fieldProps('type', errors)}
              >
                {TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
          </div>
          <div className="col-md-4">{input('date', 'Date', { type: 'date' })}</div>
          <div className="col-6 col-md-2">{input('start', 'Starts', { type: 'time' })}</div>
          <div className="col-6 col-md-2">{input('end', 'Ends', { type: 'time' })}</div>
        </div>
        <div className="form-check mb-3">
          <input
            id="online"
            name="online"
            type="checkbox"
            className="form-check-input"
            checked={values.online}
            onChange={onChange}
          />
          <label htmlFor="online" className="form-check-label">
            This is an online event
          </label>
        </div>
        <div className="row">
          <div className="col-md-5">
            {input('venue', values.online ? 'Platform (e.g. Online)' : 'Venue name')}
          </div>
          <div className="col-md-7">
            {input('address', values.online ? 'Joining details' : 'Address')}
          </div>
        </div>
        <div className="row">
          <div className="col-6 col-md-3">
            {input(
              'capacity',
              'Capacity',
              { type: 'number', min: 1 },
              'When full, people join a waitlist.',
            )}
          </div>
          <div className="col-6 col-md-3">
            {input('cost', 'Cost per person ($)', { type: 'number', min: 0 }, '0 = free')}
          </div>
        </div>
        <Field
          id="description"
          label="Description"
          error={errors.description}
          hint="Use plain language. Include what to bring and accessibility information."
        >
          <textarea
            rows="6"
            className={`form-control ${errors.description ? 'is-invalid' : ''}`}
            value={values.description}
            onChange={onChange}
            {...fieldProps('description', errors)}
          />
        </Field>
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-secondary" disabled={saving}>
            {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Publish event'}
          </button>
          <Link to="/admin/events" className="btn btn-outline-secondary text-dark">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
