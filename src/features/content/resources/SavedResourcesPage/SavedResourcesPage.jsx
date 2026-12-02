import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { contentService } from '@/features/content/contentService';
import { useAsync } from '@/lib/useAsync';
import { formatDate } from '@/lib/format';
import { EmptyState, Loading, PageHeader, useTitle } from '@/components/ui';
import SaveButton from '@/features/content/resources/SaveButton/SaveButton';
import './SavedResourcesPage.css';

export default function SavedResourcesPage() {
  useTitle('Saved resources');
  const { user } = useAuth();
  const { data, loading, reload } = useAsync(() => contentService.getSaved(user.id), [user.id]);
  return (
    <div className="page-saved-resources">
      <PageHeader
        title="Saved resources"
        subtitle="Articles and guides you've saved to read later."
      >
        <Link to="/resources" className="btn btn-primary">
          Browse the library
        </Link>
      </PageHeader>
      {loading && <Loading />}
      {!loading && data.length === 0 && (
        <EmptyState
          title="Nothing saved yet"
          text="Tap Save on any resource to keep it here."
          actionTo="/resources"
          actionLabel="Go to the resource library"
        />
      )}
      <div className="row g-3">
        {(data || []).map((r) => (
          <div className="col-md-6" key={r.id}>
            <article className="card h-100">
              <div className="card-body p-4 d-flex flex-column">
                <div className="small text-muted mb-1">
                  {r.category} · {r.format} · saved {formatDate(r.savedAt)}
                </div>
                <h2 className="h5">{r.title}</h2>
                <p className="text-muted">{r.summary}</p>
                <div className="d-flex gap-2 mt-auto">
                  <Link to={`/resources/${r.id}`} className="btn btn-sm btn-outline-primary">
                    Open<span className="visually-hidden"> {r.title}</span>
                  </Link>
                  <SaveButton
                    resourceId={r.id}
                    title={r.title}
                    initiallySaved
                    onChange={() => reload()}
                  />
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}
