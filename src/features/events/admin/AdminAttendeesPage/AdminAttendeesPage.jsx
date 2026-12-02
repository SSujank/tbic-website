import { Link, useParams } from 'react-router-dom';
import { eventsService } from '@/features/events/eventsService';
import { useAsync } from '@/lib/useAsync';
import { formatDate, formatLongDate, formatTimeRange } from '@/lib/format';
import { downloadCsv } from '@/lib/csv';
import { ErrorAlert, Loading, PageHeader, StatusBadge, useTitle } from '@/components/ui';
import './AdminAttendeesPage.css';

export default function AdminAttendeesPage() {
  const { id } = useParams();
  const event = useAsync(() => eventsService.getById(id), [id]);
  const people = useAsync(() => eventsService.getAttendees(id), [id]);
  useTitle('Attendees');
  if (event.loading || people.loading) return <Loading />;
  if (event.error) return <ErrorAlert message={event.error} />;
  const e = event.data;
  const list = people.data || [];
  const registered = list.filter((p) => p.status === 'registered');
  const waiting = list.filter((p) => p.status === 'waitlisted');

  const exportCsv = () =>
    downloadCsv(`${e.title.replace(/\W+/g, '-').toLowerCase()}-attendees.csv`, [
      [
        'Name',
        'Email',
        'Phone',
        'Status',
        'Guests',
        'Access / dietary needs',
        'Registered on',
        'Checked in',
      ],
      ...list.map((p) => [
        p.name,
        p.email,
        p.phone,
        p.status,
        p.guests,
        p.notes,
        p.registeredAt,
        '',
      ]),
    ]);

  const table = (rows, caption) => (
    <div className="card mb-4">
      <div className="table-responsive">
        <table className="table align-middle mb-0">
          <caption className="px-3">{caption}</caption>
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name</th>
              <th scope="col">Contact</th>
              <th scope="col">Guests</th>
              <th scope="col">Needs</th>
              <th scope="col">Registered</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan="6" className="text-muted text-center py-3">
                  No one yet.
                </td>
              </tr>
            )}
            {rows.map((p, i) => (
              <tr key={p.id}>
                <td>{i + 1}</td>
                <td className="fw-semibold">{p.name}</td>
                <td>
                  <a href={`mailto:${p.email}`}>{p.email}</a>
                  <div className="small text-muted">{p.phone}</div>
                </td>
                <td>{p.guests || '—'}</td>
                <td>{p.notes || '—'}</td>
                <td className="text-nowrap">{formatDate(p.registeredAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="page-admin-attendees">
      <Link to="/admin/events" className="d-inline-block mb-3">
        ← All events
      </Link>
      <PageHeader
        title={e.title}
        subtitle={`${formatLongDate(e.date)} · ${formatTimeRange(e.start, e.end)} · ${e.taken} of ${e.capacity} places taken`}
      >
        <button
          className="btn btn-outline-primary bg-white"
          onClick={exportCsv}
          disabled={!list.length}
        >
          Export check-in list (CSV)
        </button>
        <button className="btn btn-outline-primary bg-white" onClick={() => window.print()}>
          Print
        </button>
      </PageHeader>
      <h2 className="h5 d-flex align-items-center gap-2">
        Registered <StatusBadge status="registered">{registered.length}</StatusBadge>
      </h2>
      {table(registered, 'Registered attendees')}
      <h2 className="h5 d-flex align-items-center gap-2">
        Waitlist <StatusBadge status="waitlisted">{waiting.length}</StatusBadge>
      </h2>
      {table(waiting, 'Waitlist, in order — people move up automatically when someone cancels')}
    </div>
  );
}
