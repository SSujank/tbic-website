import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { donationsService } from '@/features/donations/donationsService';
import { useAsync } from '@/lib/useAsync';
import { formatDate, formatMoney, receiptNo, todayISO } from '@/lib/format';
import { downloadCsv } from '@/lib/csv';
import { EmptyState, Loading, PageHeader, StatusBadge, useTitle } from '@/components/ui';
import './MyDonationsPage.css';

// Australian financial year: 1 July – 30 June
function financialYear(dateISO) {
  const [y, m] = dateISO.split('-').map(Number);
  const start = m >= 7 ? y : y - 1;
  return `${start}–${String(start + 1).slice(2)}`;
}

export default function MyDonationsPage() {
  useTitle('My donations');
  const { user } = useAuth();
  const { data, loading } = useAsync(() => donationsService.getMine(user.id), [user.id]);
  const list = data || [];
  const thisFY = financialYear(todayISO());
  const fyTotal = list
    .filter((d) => financialYear(d.date) === thisFY)
    .reduce((s, d) => s + d.amount, 0);
  const total = list.reduce((s, d) => s + d.amount, 0);

  const exportCsv = () =>
    downloadCsv(`tbic-donations-${user.name.replace(/\W+/g, '-').toLowerCase()}.csv`, [
      ['Receipt', 'Date', 'Amount (AUD)', 'Type', 'Financial year'],
      ...list.map((d) => [
        receiptNo(d.id),
        d.date,
        d.amount.toFixed(2),
        d.frequency,
        financialYear(d.date),
      ]),
    ]);

  return (
    <div className="page-my-donations">
      <PageHeader title="My donations" subtitle="Your donation history and tax receipts.">
        {list.length > 0 && (
          <button className="btn btn-outline-primary" onClick={exportCsv}>
            Download for tax time (CSV)
          </button>
        )}
        <Link to="/donate" className="btn btn-secondary">
          Make a donation
        </Link>
      </PageHeader>
      {loading && <Loading />}
      {!loading && list.length === 0 && (
        <EmptyState
          title="No donations yet"
          text="Every gift helps us run picnics, peer support and workshops."
          actionTo="/donate"
          actionLabel="Donate now"
        />
      )}
      {list.length > 0 && (
        <>
          <div className="row g-3 mb-4">
            <div className="col-sm-6 col-lg-4">
              <div className="card p-4 stat-card">
                <div className="text-muted">This financial year ({thisFY})</div>
                <div className="value">{formatMoney(fyTotal)}</div>
              </div>
            </div>
            <div className="col-sm-6 col-lg-4">
              <div className="card p-4 stat-card">
                <div className="text-muted">Total given — thank you!</div>
                <div className="value">{formatMoney(total)}</div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <caption className="visually-hidden">Your donations</caption>
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">Receipt</th>
                    <th scope="col">Type</th>
                    <th scope="col">Status</th>
                    <th scope="col" className="text-end">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((d) => (
                    <tr key={d.id}>
                      <td>{formatDate(d.date)}</td>
                      <td>{receiptNo(d.id)}</td>
                      <td className="text-capitalize">{d.frequency}</td>
                      <td>
                        <StatusBadge status="paid" />
                      </td>
                      <td className="text-end fw-semibold">{formatMoney(d.amount, 2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
