import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { usersService } from '../../services/usersService';
import { useAsync } from '../../services/useAsync';
import { formatDate } from '../../services/format';
import { downloadCsv } from '../../services/csv';
import { ErrorAlert, Loading, PageHeader, StatusBadge, useTitle } from '../../components/ui';

export default function AdminUsersPage() {
  useTitle('Users & roles');
  const { user: me } = useAuth();
  const { data, loading, error, reload } = useAsync(() => usersService.getAll(), []);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('all');
  const [status, setStatus] = useState('all');
  const [busy, setBusy] = useState(null);
  const [notice, setNotice] = useState('');

  const users = (data || []).filter(
    (u) =>
      (role === 'all' || u.role === role) &&
      (status === 'all' || (status === 'active' ? u.active : !u.active)) &&
      `${u.name} ${u.email} ${u.suburb}`.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const run = async (id, fn, msg) => {
    setBusy(id);
    await fn();
    await reload();
    setBusy(null);
    setNotice(msg);
  };

  const exportCsv = () =>
    downloadCsv('tbic-members.csv', [
      ['Name', 'Email', 'Phone', 'Suburb', 'Role', 'Status', 'Joined'],
      ...users.map((u) => [
        u.name,
        u.email,
        u.phone,
        u.suburb,
        u.role,
        u.active ? 'Active' : 'Suspended',
        u.joined,
      ]),
    ]);

  return (
    <>
      <PageHeader title="Users & roles" subtitle={data ? `${data.length} accounts` : ''}>
        <button className="btn btn-outline-primary bg-white" onClick={exportCsv}>
          Export CSV
        </button>
      </PageHeader>
      <div className="card p-3 mb-3">
        <div className="row g-2">
          <div className="col-md-6">
            <label htmlFor="u-search" className="visually-hidden">
              Search users
            </label>
            <input
              id="u-search"
              type="search"
              className="form-control"
              placeholder="Search name, email or suburb"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="col-6 col-md-3">
            <label htmlFor="u-role" className="visually-hidden">
              Role
            </label>
            <select
              id="u-role"
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="all">All roles</option>
              <option value="member">Members</option>
              <option value="admin">Administrators</option>
            </select>
          </div>
          <div className="col-6 col-md-3">
            <label htmlFor="u-status" className="visually-hidden">
              Status
            </label>
            <select
              id="u-status"
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="all">Any status</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>
      </div>
      <div aria-live="polite">
        {notice && <div className="alert alert-success py-2">{notice}</div>}
      </div>
      {loading && <Loading />}
      <ErrorAlert message={error} onRetry={reload} />
      {data && (
        <div className="card">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Joined</th>
                  <th scope="col">Role</th>
                  <th scope="col">Status</th>
                  <th scope="col">
                    <span className="visually-hidden">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center text-muted py-4">
                      No users match.
                    </td>
                  </tr>
                )}
                {users.map((u) => {
                  const isMe = u.id === me.id;
                  return (
                    <tr key={u.id}>
                      <td>
                        <span className="fw-semibold">{u.name}</span>{' '}
                        {isMe && <span className="status-badge past">You</span>}
                        <div className="small text-muted">{u.suburb}</div>
                      </td>
                      <td>{u.email}</td>
                      <td className="text-nowrap">{formatDate(u.joined)}</td>
                      <td>
                        <label htmlFor={`role-${u.id}`} className="visually-hidden">
                          Role for {u.name}
                        </label>
                        <select
                          id={`role-${u.id}`}
                          className="form-select form-select-sm"
                          style={{ minWidth: '9rem' }}
                          value={u.role}
                          disabled={isMe || busy === u.id}
                          onChange={(e) => {
                            const r = e.target.value;
                            if (
                              r === 'admin' &&
                              !window.confirm(`Give ${u.name} full administrator access?`)
                            )
                              return;
                            run(
                              u.id,
                              () => usersService.setRole(u.id, r, me.name),
                              `${u.name} is now ${r === 'admin' ? 'an administrator' : 'a member'}.`,
                            );
                          }}
                        >
                          <option value="member">Member</option>
                          <option value="admin">Administrator</option>
                        </select>
                      </td>
                      <td>
                        <StatusBadge status={u.active ? 'active' : 'suspended'} />
                      </td>
                      <td className="text-end">
                        {!isMe && (
                          <button
                            className={`btn btn-sm ${u.active ? 'btn-outline-danger' : 'btn-outline-success'}`}
                            disabled={busy === u.id}
                            onClick={() => {
                              if (
                                u.active &&
                                !window.confirm(
                                  `Suspend ${u.name}? They won't be able to log in until reactivated.`,
                                )
                              )
                                return;
                              run(
                                u.id,
                                () => usersService.setActive(u.id, !u.active, me.name),
                                `${u.name} has been ${u.active ? 'suspended' : 'reactivated'}.`,
                              );
                            }}
                          >
                            {u.active ? 'Suspend' : 'Reactivate'}
                            <span className="visually-hidden"> {u.name}</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
