import { useState } from 'react';
import { donationsService } from '@/features/donations/donationsService';
import { useAsync } from '@/lib/useAsync';
import { formatDate, formatMoney, receiptNo } from '@/lib/format';
import { downloadCsv } from '@/lib/csv';
import { ErrorAlert, Loading, PageHeader, StatusBadge, useTitle } from '@/components/ui';
import './AdminDonationsPage.css';

export default function AdminDonationsPage() {
  useTitle('Donations');
  const { data, loading, error, reload } = useAsync(() => donationsService.getAll(), []);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [freq, setFreq] = useState('all');

  const rows = (data || []).filter(
    (d) =>
      (!from || d.date >= from) &&
      (!to || d.date <= to) &&
      (freq === 'all' || d.frequency === freq),
  );
  const total = rows.reduce((s, d) => s + d.amount, 0);
  const donors = new Set(rows.map((d) => d.email)).size;

  const exportCsv = () =>
    downloadCsv(`tbic-donations${from ? `-from-${from}` : ''}${to ? `-to-${to}` : ''}.csv`, [
      [
        'Receipt',
        'Date',
        'Donor',
        'Email',
        'Amount (AUD)',
        'Type',
        'In memory / honour of',
        'Status',
      ],
      ...rows.map((d) => [
        receiptNo(d.id),
        d.date,
        d.name,
        d.email,
        d.amount.toFixed(2),
        d.frequency,
        d.inMemoryOf || '',
        d.status,
      ]),
    ]);

  return (
    <div className="page-admin-donations">
      <PageHeader
        title="Donations"
        subtitle="View donation history and export reports by date range."
      >
        <button
          className="btn btn-outline-primary bg-white"
          onClick={exportCsv}
          disabled={!rows.length}
        >
          Export CSV
        </button>
        <button className="btn btn-outline-primary bg-white" onClick={() => window.print()}>
          Print / save as PDF
        </button>
      </PageHeader>
      <div className="card p-3 mb-3">
        <div className="row g-2 align-items-end">
          <div className="col-6 col-md-3">
            <label htmlFor="from" className="form-label fw-semibold">
              From
            </label>
            <input
              id="from"
              type="date"
              className="form-control"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </div>
          <div className="col-6 col-md-3">
            <label htmlFor="to" className="form-label fw-semibold">
              To
            </label>
            <input
              id="to"
              type="date"
              className="form-control"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </div>
          <div className="col-6 col-md-3">
            <label htmlFor="freq" className="form-label fw-semibold">
              Type
            </label>
            <select
              id="freq"
              className="form-select"
              value={freq}
              onChange={(e) => setFreq(e.target.value)}
            >
              <option value="all">All</option>
              <option value="one-off">One-off</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
          <div className="col-6 col-md-3">
            <button
              className="btn btn-link"
              onClick={() => {
                setFrom('');
                setTo('');
                setFreq('all');
              }}
            >
              Clear filters
            </button>
          </div>
        </div>
      </div>
      <div className="row g-3 mb-3">
        <div className="col-sm-4">
          <div className="card p-3 stat-card">
            <div className="text-muted">Total</div>
            <div className="value">{formatMoney(total)}</div>
          </div>
        </div>
        <div className="col-sm-4">
          <div className="card p-3 stat-card">
            <div className="text-muted">Donations</div>
            <div className="value">{rows.length}</div>
          </div>
        </div>
        <div className="col-sm-4">
          <div className="card p-3 stat-card">
            <div className="text-muted">Donors</div>
            <div className="value">{donors}</div>
          </div>
        </div>
      </div>
      {loading && <Loading />}
      <ErrorAlert message={error} onRetry={reload} />
      {data && (
        <div className="card">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Receipt</th>
                  <th scope="col">Donor</th>
                  <th scope="col">Type</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="text-end">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center text-muted py-4">
                      No donations in this range.
                    </td>
                  </tr>
                )}
                {rows.map((d) => (
                  <tr key={d.id}>
                    <td className="text-nowrap">{formatDate(d.date)}</td>
                    <td>{receiptNo(d.id)}</td>
                    <td>
                      {d.name}
                      <div className="small text-muted">
                        {d.email}
                        {d.inMemoryOf ? ` · In memory of ${d.inMemoryOf}` : ''}
                      </div>
                    </td>
                    <td className="text-capitalize">{d.frequency}</td>
                    <td>
                      <StatusBadge status={d.status} />
                    </td>
                    <td className="text-end fw-semibold">{formatMoney(d.amount, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
