import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { formatLongDate, formatMoney, receiptNo } from '@/lib/format';
import { useTitle } from '@/components/ui';
import './ThankYouPage.css';

export default function ThankYouPage() {
  useTitle('Thank you');
  const { state } = useLocation();
  const { isLoggedIn } = useAuth();
  const d = state?.donation;
  if (!d) return <Navigate to="/donate" replace />;
  const first = d.name && d.name !== 'Anonymous' ? d.name.split(' ')[0] : '';

  return (
    <div className="page-thank-you container py-5 text-center mw-40">
      <span className="eyebrow">Donation received</span>
      <h1>Thank you{first ? `, ${first}` : ''}!</h1>
      <p className="fs-5">
        Your {d.frequency === 'monthly' ? 'monthly ' : ''}gift of{' '}
        <strong>{formatMoney(d.amount)}</strong> helps people living with brain injury stay
        connected and supported.
      </p>
      <div className="card text-start my-4">
        <div className="card-body p-4">
          <h2 className="h5">Your receipt</h2>
          <dl className="row mb-0">
            <dt className="col-5">Receipt number</dt>
            <dd className="col-7">{receiptNo(d.id)}</dd>
            <dt className="col-5">Date</dt>
            <dd className="col-7">{formatLongDate(d.date)}</dd>
            <dt className="col-5">Amount</dt>
            <dd className="col-7">
              {formatMoney(d.amount, 2)} ({d.frequency})
            </dd>
            {d.inMemoryOf && (
              <>
                <dt className="col-5">In memory / honour of</dt>
                <dd className="col-7">{d.inMemoryOf}</dd>
              </>
            )}
            <dt className="col-5">Emailed to</dt>
            <dd className="col-7 mb-0">{d.email}</dd>
          </dl>
        </div>
      </div>
      <div className="d-flex flex-wrap gap-2 justify-content-center">
        <Link className="btn btn-primary" to="/events">
          See upcoming events
        </Link>
        {isLoggedIn && (
          <Link className="btn btn-outline-primary" to="/dashboard/donations">
            View my donations
          </Link>
        )}
        <button className="btn btn-outline-primary" onClick={() => window.print()}>
          Print receipt
        </button>
      </div>
    </div>
  );
}
