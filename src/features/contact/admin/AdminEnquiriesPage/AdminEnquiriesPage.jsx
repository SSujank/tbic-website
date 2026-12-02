import { useState } from 'react';
import { contactService } from '@/features/contact/contactService';
import { useAsync } from '@/lib/useAsync';
import { formatDateTime } from '@/lib/format';
import { Loading, PageHeader, StatusBadge, useTitle } from '@/components/ui';
import './AdminEnquiriesPage.css';

export default function AdminEnquiriesPage() {
  useTitle('Enquiries');
  const { data, loading, reload } = useAsync(() => contactService.getAll(), []);
  const [filter, setFilter] = useState('new');
  const rows = (data || []).filter((c) => filter === 'all' || c.status === filter);

  const mark = async (c, status) => {
    await contactService.setStatus(c.id, status);
    reload();
  };

  return (
    <div className="page-admin-enquiries">
      <PageHeader
        title="Enquiries"
        subtitle="Messages from the contact form and volunteer sign-ups."
      />
      <div className="pill-tabs mb-3" role="group" aria-label="Show">
        {[
          ['new', 'Needs reply'],
          ['replied', 'Replied'],
          ['all', 'All'],
        ].map(([k, label]) => (
          <button
            key={k}
            className={`btn ${filter === k ? 'btn-primary' : 'btn-light border'}`}
            aria-pressed={filter === k}
            onClick={() => setFilter(k)}
          >
            {label}
          </button>
        ))}
      </div>
      {loading && <Loading />}
      {!loading && rows.length === 0 && <div className="card p-4">No enquiries here.</div>}
      <div className="d-grid gap-3">
        {rows.map((c) => (
          <article key={c.id} className="card">
            <div className="card-body p-4">
              <div className="d-flex flex-wrap justify-content-between gap-2 mb-2">
                <div>
                  <h2 className="h5 mb-0">
                    {c.name} <span className="fw-normal text-muted fs-6">· {c.topic}</span>
                  </h2>
                  <div className="small text-muted">{formatDateTime(c.date)}</div>
                </div>
                <StatusBadge status={c.status === 'new' ? 'new' : 'replied'}>
                  {c.status === 'new' ? 'Needs reply' : 'Replied'}
                </StatusBadge>
              </div>
              <p>{c.message}</p>
              <div className="d-flex flex-wrap gap-2 align-items-center">
                <a
                  className="btn btn-sm btn-primary"
                  href={`mailto:${c.email}?subject=${encodeURIComponent(`Re: your ${c.topic.toLowerCase()} enquiry`)}`}
                >
                  Reply by email<span className="visually-hidden"> to {c.name}</span>
                </a>
                {c.phone && (
                  <a
                    className="btn btn-sm btn-outline-primary"
                    href={`tel:${c.phone.replace(/\s/g, '')}`}
                  >
                    Call {c.phone}
                  </a>
                )}
                {c.status === 'new' ? (
                  <button
                    className="btn btn-sm btn-outline-success"
                    onClick={() => mark(c, 'replied')}
                  >
                    Mark as replied
                  </button>
                ) : (
                  <button className="btn btn-sm btn-link" onClick={() => mark(c, 'new')}>
                    Mark as needing reply
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
