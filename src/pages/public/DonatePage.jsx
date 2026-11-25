// Donation page (FR-5, FR-16). Card fields here are a stand-in for Stripe's own secure
// card element, which will replace them when the backend is connected — so TBIC never handles card numbers.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { donationsService } from '../../services/donationsService';
import { formatMoney } from '../../services/format';
import { ErrorAlert, Field, fieldProps, useTitle } from '../../components/ui';
import { focusFirstError, isEmail, required, validate } from '../../components/validation';
import Icon from '../../components/Icon';

const PRESETS = [25, 50, 100, 250];
const IMPACT = [
  { amount: 25, text: 'Supplies for one family at a community picnic' },
  { amount: 50, text: "A carer's place at a support workshop" },
  { amount: 100, text: 'Printed resources for a regional outreach event' },
  { amount: 250, text: 'A full service-provider training session' },
];
const digits = (v) => v.replace(/\D/g, '');

export default function DonatePage() {
  useTitle('Make a donation');
  const { user } = useAuth();
  const navigate = useNavigate();
  const [frequency, setFrequency] = useState('one-off');
  const [preset, setPreset] = useState(50);
  const [other, setOther] = useState('');
  const [values, setValues] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    inMemory: false,
    inMemoryOf: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [paying, setPaying] = useState(false);

  const amount = preset === 'other' ? Number(other) : preset;

  const onChange = (e) => {
    const { name, type, checked } = e.target;
    let value = type === 'checkbox' ? checked : e.target.value;
    if (name === 'cardNumber')
      value = digits(value)
        .slice(0, 16)
        .replace(/(.{4})/g, '$1 ')
        .trim();
    if (name === 'expiry') {
      const d = digits(value).slice(0, 4);
      value = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
    }
    if (name === 'cvc') value = digits(value).slice(0, 4);
    setValues({ ...values, [name]: value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(
      { ...values, other },
      {
        other: [
          [
            () => preset !== 'other' || (amount >= 2 && amount <= 10000),
            'Enter an amount between $2 and $10,000.',
          ],
        ],
        name: [required('Please enter your full name.')],
        email: [
          required('Please enter your email for the receipt.'),
          [isEmail, 'Please enter a valid email address.'],
        ],
        inMemoryOf: [
          [(v, all) => !all.inMemory || v.trim() !== '', "Please enter the person's name."],
        ],
        cardNumber: [[(v) => digits(v).length === 16, 'Enter the 16-digit card number.']],
        expiry: [
          [(v) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(v), 'Enter the expiry date as MM/YY.'],
          [
            (v) => {
              const [m, y] = v.split('/').map(Number);
              return new Date(2000 + y, m) > new Date();
            },
            'This card has expired.',
          ],
        ],
        cvc: [[(v) => v.length >= 3, 'Enter the 3 or 4 digit security code.']],
      },
    );
    setErrors(errs);
    focusFirstError(errs);
    if (Object.keys(errs).length) return;
    setPaying(true);
    setServerError('');
    try {
      const donation = await donationsService.pay({
        ...values,
        amount,
        frequency,
        inMemoryOf: values.inMemory ? values.inMemoryOf : '',
        user,
      });
      navigate('/donate/thank-you', { state: { donation } });
    } catch (err) {
      setServerError(err.message);
      setPaying(false);
    }
  };

  const err = (k) => (errors[k] ? 'is-invalid' : '');

  return (
    <>
      <section className="hero py-5 text-center">
        <div className="container py-lg-3 position-relative">
          <span className="eyebrow eyebrow-dark">Make a Donation</span>
          <h1 className="display-6 fw-bold">Your generosity changes lives</h1>
          <p className="lead mx-auto" style={{ maxWidth: '38rem' }}>
            All donations over $2 are tax deductible. Choose a one-off gift or become a monthly
            supporter.
          </p>
        </div>
      </section>

      <div className="container py-5">
        <div className="row g-4 justify-content-center">
          <div className="col-lg-7 col-xl-6">
            <form className="card p-4 p-md-5" onSubmit={onSubmit} noValidate>
              <ErrorAlert message={serverError} />
              <fieldset className="mb-4">
                <legend className="visually-hidden">How often?</legend>
                <div className="d-flex rounded-pill p-1 section-sand">
                  {['one-off', 'monthly'].map((f) => (
                    <button
                      key={f}
                      type="button"
                      className={`btn flex-fill ${frequency === f ? 'btn-primary' : 'text-dark'}`}
                      aria-pressed={frequency === f}
                      onClick={() => setFrequency(f)}
                    >
                      {f === 'one-off' ? 'One-off donation' : 'Monthly donation'}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="mb-3">
                <legend className="form-label fw-semibold fs-6">Choose an amount</legend>
                <div className="row g-2">
                  {[...PRESETS, 'other'].map((p) => (
                    <div className="col" key={p} style={{ minWidth: '5rem' }}>
                      <button
                        type="button"
                        className="choice-btn"
                        aria-pressed={preset === p}
                        onClick={() => setPreset(p)}
                      >
                        {p === 'other' ? 'Other' : `$${p}`}
                      </button>
                    </div>
                  ))}
                </div>
              </fieldset>
              {preset === 'other' && (
                <Field id="other" label="Your amount (AUD)" error={errors.other}>
                  <div className="input-group">
                    <span className="input-group-text">$</span>
                    <input
                      type="number"
                      min="2"
                      inputMode="decimal"
                      className={`form-control ${err('other')}`}
                      value={other}
                      onChange={(e) => setOther(e.target.value)}
                      {...fieldProps('other', errors)}
                      autoFocus
                    />
                  </div>
                </Field>
              )}

              <Field id="name" label="Full name" error={errors.name}>
                <input
                  className={`form-control ${err('name')}`}
                  autoComplete="name"
                  value={values.name}
                  onChange={onChange}
                  {...fieldProps('name', errors)}
                />
              </Field>
              <Field
                id="email"
                label="Email"
                error={errors.email}
                hint="We'll email your tax receipt here."
              >
                <input
                  type="email"
                  className={`form-control ${err('email')}`}
                  autoComplete="email"
                  value={values.email}
                  onChange={onChange}
                  {...fieldProps('email', errors)}
                />
              </Field>
              <Field id="phone" label="Phone (optional)">
                <input
                  type="tel"
                  className="form-control"
                  autoComplete="tel"
                  placeholder="04xx xxx xxx"
                  value={values.phone}
                  onChange={onChange}
                  {...fieldProps('phone', errors)}
                />
              </Field>
              <div className="form-check mb-3">
                <input
                  id="inMemory"
                  name="inMemory"
                  type="checkbox"
                  className="form-check-input"
                  checked={values.inMemory}
                  onChange={onChange}
                />
                <label htmlFor="inMemory" className="form-check-label">
                  Add this donation as a gift in memory / honour of someone
                </label>
              </div>
              {values.inMemory && (
                <Field id="inMemoryOf" label="In memory / honour of" error={errors.inMemoryOf}>
                  <input
                    className={`form-control ${err('inMemoryOf')}`}
                    value={values.inMemoryOf}
                    onChange={onChange}
                    {...fieldProps('inMemoryOf', errors)}
                  />
                </Field>
              )}

              <fieldset className="border rounded-3 p-3 mb-3">
                <legend className="float-none w-auto px-2 fs-6 fw-semibold mb-0">
                  <Icon name="lock" size={16} /> Payment details
                </legend>
                <Field id="cardNumber" label="Card number" error={errors.cardNumber}>
                  <input
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="1234 1234 1234 1234"
                    className={`form-control ${err('cardNumber')}`}
                    value={values.cardNumber}
                    onChange={onChange}
                    {...fieldProps('cardNumber', errors)}
                  />
                </Field>
                <div className="row">
                  <div className="col-6">
                    <Field
                      id="expiry"
                      label="Expiry (MM/YY)"
                      error={errors.expiry}
                      className="mb-0"
                    >
                      <input
                        inputMode="numeric"
                        autoComplete="cc-exp"
                        placeholder="MM/YY"
                        className={`form-control ${err('expiry')}`}
                        value={values.expiry}
                        onChange={onChange}
                        {...fieldProps('expiry', errors)}
                      />
                    </Field>
                  </div>
                  <div className="col-6">
                    <Field id="cvc" label="Security code" error={errors.cvc} className="mb-0">
                      <input
                        inputMode="numeric"
                        autoComplete="cc-csc"
                        className={`form-control ${err('cvc')}`}
                        value={values.cvc}
                        onChange={onChange}
                        {...fieldProps('cvc', errors)}
                      />
                    </Field>
                  </div>
                </div>
              </fieldset>
              <p className="small text-muted">
                <Icon name="lock" size={14} /> Payments are processed by an encrypted, PCI-compliant
                payment gateway (Stripe). TBIC never stores your card details.
              </p>
              <button type="submit" className="btn btn-secondary btn-lg w-100" disabled={paying}>
                {paying
                  ? 'Processing payment…'
                  : `Donate ${amount >= 2 ? formatMoney(amount) : ''}${frequency === 'monthly' ? ' monthly' : ' now'}`}
              </button>
              <p className="small text-muted mt-3 mb-0">
                Demo mode: use card 4242 4242 4242 4242 with any future expiry and any 3-digit code.
                Card 4000 0000 0000 0002 shows a declined payment.
              </p>
            </form>
          </div>
          <div className="col-lg-5 col-xl-4">
            <aside className="section-sand rounded-4 p-4 p-md-5">
              <h2 className="h4">Where your donation goes</h2>
              <ul className="list-unstyled mb-3">
                {IMPACT.map((i) => (
                  <li key={i.amount} className="d-flex gap-3 py-3 border-bottom">
                    <strong className="text-primary fs-5" style={{ minWidth: '3.5rem' }}>
                      ${i.amount}
                    </strong>
                    <span>{i.text}</span>
                  </li>
                ))}
              </ul>
              <p className="small mb-0">
                Receipts are emailed automatically{user ? ' and saved to your member account' : ''}{' '}
                for tax time.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
