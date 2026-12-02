import { useState } from 'react';
import { reportsService } from '@/features/admin/reportsService';
import { useAsync } from '@/lib/useAsync';
import { formatDateTime } from '@/lib/format';
import { downloadCsv } from '@/lib/csv';
import { Loading, PageHeader, useTitle } from '@/components/ui';
import './AdminActivityPage.css';

const TYPES = {
  account: 'Accounts & logins',
  event_registration: 'Event registrations',
  donation: 'Donations',
  content: 'Content changes',
  admin: 'Admin actions',
  forum: 'Forum',
  contact: 'Enquiries',
};
const PAGE = 15;

export default function AdminActivityPage() {
  useTitle('Activity log');
  const { data, loading } = useAsync(() => reportsService.getActivity(), []);
  const [type, setType] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const rows = (data || []).filter(
    (a) =>
      (type === 'all' || a.action === type) &&
      `${a.user} ${a.detail}`.toLowerCase().includes(search.trim().toLowerCase()),
  );
  const pages = Math.max(Math.ceil(rows.length / PAGE), 1);
  const visible = rows.slice((page - 1) * PAGE, page * PAGE);

  return (
    <div className="page-admin-activity">
      <PageHeader
        title="Activity log"
        subtitle="Logins, registrations, donations and every admin change — for accountability."
      >
        <button
          className="btn btn-outline-primary bg-white"
          onClick={() =>
            downloadCsv('tbic-activity-log.csv', [
              ['When', 'Who', 'Type', 'Detail'],
              ...rows.map((a) => [a.date, a.user, TYPES[a.action] || a.action, a.detail]),
            ])
          }
        >
          Export CSV
        </button>
      </PageHeader>
      <div className="card p-3 mb-3">
        <div className="row g-2">
          <div className="col-md-7">
            <label htmlFor="a-search" className="visually-hidden">
              Search activity
            </label>
            <input
              id="a-search"
              type="search"
              className="form-control"
              placeholder="Search by person or detail"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <div className="col-md-5">
            <label htmlFor="a-type" className="visually-hidden">
              Type
            </label>
            <select
              id="a-type"
              className="form-select"
              value={type}
              onChange={(e) => {
                setType(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">All activity</option>
              {Object.entries(TYPES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      {loading && <Loading />}
      {data && (
        <div className="card">
          <div className="table-responsive">
            <table className="table mb-0">
              <thead>
                <tr>
                  <th scope="col">When</th>
                  <th scope="col">Who</th>
                  <th scope="col">Type</th>
                  <th scope="col">Detail</th>
                </tr>
              </thead>
              <tbody>
                {visible.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center text-muted py-4">
                      No activity matches.
                    </td>
                  </tr>
                )}
                {visible.map((a) => (
                  <tr key={a.id}>
                    <td className="text-nowrap">{formatDateTime(a.date)}</td>
                    <td className="fw-semibold">{a.user}</td>
                    <td>
                      <span className="status-badge past">{TYPES[a.action] || a.action}</span>
                    </td>
                    <td>{a.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {pages > 1 && (
        <nav aria-label="Activity pages" className="mt-3">
          <ul className="pagination">
            {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
              <li key={p} className={`page-item ${p === page ? 'active' : ''}`}>
                <button
                  className="page-link"
                  aria-current={p === page ? 'page' : undefined}
                  onClick={() => setPage(p)}
                >
                  {p}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
