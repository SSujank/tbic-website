import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { reportsService } from '@/features/admin/reportsService';
import { usersService } from '@/features/admin/usersService';
import { useAsync } from '@/lib/useAsync';
import { formatDate, formatMoney, timeAgo } from '@/lib/format';
import { downloadCsv } from '@/lib/csv';
import { ErrorAlert, Loading, StatusBadge, useTitle } from '@/components/ui';
import './AdminOverviewPage.css';

function Stat({ label, value, note, warn }) {
  return (
    <div className="col-sm-6 col-xl-3">
      <div className="card h-100 stat-card">
        <div className="card-body p-4">
          <div className="text-muted">{label}</div>
          <div className="value">{value}</div>
          {note && (
            <div className={`small fw-semibold ${warn ? 'text-warning-emphasis' : 'text-primary'}`}>
              {note}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminOverviewPage() {
  useTitle('Admin overview');
  const { user } = useAuth();
  const overview = useAsync(() => reportsService.getOverview(), []);
  const activity = useAsync(() => reportsService.getActivity(), []);
  const members = useAsync(() => usersService.getAll(), []);

  if (overview.loading) return <Loading label="Loading overview…" />;
  if (overview.error) return <ErrorAlert message={overview.error} onRetry={overview.reload} />;
  const o = overview.data;
  const max = Math.max(...o.donationMonths.map((m) => m.total), 1);

  const exportReport = () =>
    downloadCsv('tbic-summary-report.csv', [
      ['Measure', 'Value'],
      ['Active members', o.activeMembers],
      ['New members this month', o.newMembersThisMonth],
      ['Upcoming events', o.upcomingEvents],
      ['Upcoming registrations', o.upcomingRegistrations],
      ['People on waitlists', o.waitlisted],
      ['Donations this month (AUD)', o.donationsThisMonth],
      [],
      ['Month', 'Donations (AUD)', 'New members'],
      ...o.donationMonths.map((m, i) => [m.label, m.total, o.memberMonths[i].total]),
    ]);

  return (
    <div className="page-admin-overview">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <span className="eyebrow bg-white">Administrator</span>
          <h1 className="h2 mb-0">
            Welcome back, {user.name.split(' ')[0] === 'TBIC' ? 'Admin' : user.name.split(' ')[0]}
          </h1>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary bg-white" onClick={exportReport}>
            Export Report
          </button>
          <Link to="/admin/events/new" className="btn btn-secondary">
            + New Event
          </Link>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <Stat
          label="Active Members"
          value={o.activeMembers}
          note={`${o.newMembersThisMonth} joined this month`}
        />
        <Stat
          label="Upcoming Events"
          value={o.upcomingEvents}
          note={`${o.upcomingRegistrations} registrations · ${o.waitlisted} waitlisted`}
        />
        <Stat label="Donations (this month)" value={formatMoney(o.donationsThisMonth)} />
        <Stat
          label="Open Enquiries"
          value={o.openMessages}
          note={
            o.flaggedPosts
              ? `${o.flaggedPosts} forum post${o.flaggedPosts > 1 ? 's' : ''} flagged – needs review`
              : 'No flagged posts'
          }
          warn={o.flaggedPosts > 0}
        />
      </div>

      <div className="row g-3 mb-4">
        <div className="col-xl-7">
          <div className="card h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 mb-0">Donations, last 6 months</h2>
                <span className="eyebrow mb-0">AUD</span>
              </div>
              <div className="bar-chart" aria-hidden="true">
                {o.donationMonths.map((m, i) => (
                  <div
                    key={m.key}
                    className={`bar ${i === o.donationMonths.length - 1 ? 'current' : ''}`}
                    style={{ height: `${Math.max((m.total / max) * 100, 2)}%` }}
                    title={`${m.label}: ${formatMoney(m.total)}`}
                  />
                ))}
              </div>
              <div className="d-flex gap-2 mt-2 small text-muted" aria-hidden="true">
                {o.donationMonths.map((m) => (
                  <div key={m.key} className="flex-fill text-center">
                    {m.label}
                    <br />
                    {formatMoney(m.total)}
                  </div>
                ))}
              </div>
              <table className="visually-hidden">
                <caption>Donations by month</caption>
                <tbody>
                  {o.donationMonths.map((m) => (
                    <tr key={m.key}>
                      <th scope="row">{m.label}</th>
                      <td>{formatMoney(m.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="col-xl-5">
          <div className="card h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h2 className="h5 mb-0">Recent activity log</h2>
                <Link to="/admin/activity">View all</Link>
              </div>
              <div className="table-responsive">
                <table className="table mb-0">
                  <caption className="visually-hidden">Recent activity</caption>
                  <tbody>
                    {(activity.data || []).slice(0, 5).map((a) => (
                      <tr key={a.id}>
                        <td className="fw-semibold">{a.user}</td>
                        <td>{a.detail}</td>
                        <td className="text-muted small text-nowrap">{timeAgo(a.date)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="h5 mb-0">Members</h2>
            <Link to="/admin/users">View all →</Link>
          </div>
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Role</th>
                  <th scope="col">Status</th>
                  <th scope="col">Joined</th>
                </tr>
              </thead>
              <tbody>
                {(members.data || [])
                  .filter((m) => m.id !== 7)
                  .slice(-5)
                  .reverse()
                  .map((m) => (
                    <tr key={m.id}>
                      <td>{m.name}</td>
                      <td>{m.email}</td>
                      <td className="text-capitalize">{m.role}</td>
                      <td>
                        <StatusBadge status={m.active ? 'active' : 'suspended'} />
                      </td>
                      <td>{formatDate(m.joined, { month: 'short', year: 'numeric' })}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
