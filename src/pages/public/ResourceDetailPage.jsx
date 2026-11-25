import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { contentService } from '../../services/contentService';
import { useAsync } from '../../services/useAsync';
import { formatLongDate } from '../../services/format';
import { ErrorAlert, Loading, RichText, useTitle } from '../../components/ui';
import SaveButton from '../../components/SaveButton';
import Icon from '../../components/Icon';

export default function ResourceDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data: r, loading, error } = useAsync(() => contentService.getResource(id), [id]);
  const saved = useAsync(
    () => (user ? contentService.getSavedIds(user.id) : Promise.resolve([])),
    [user?.id],
  );
  useTitle(r?.title || 'Resource');

  return (
    <div className="container py-5">
      <Link to="/resources" className="d-inline-flex align-items-center gap-1 mb-4">
        <Icon name="back" size={18} /> Resource library
      </Link>
      {loading && <Loading />}
      <ErrorAlert message={error} />
      {r && (
        <article>
          <span className="eyebrow">{r.category}</span>
          <h1 style={{ maxWidth: '42rem' }}>{r.title}</h1>
          <p className="text-muted">
            {r.format} · {r.minutes} min read · Updated {formatLongDate(r.date)}
          </p>
          <div className="d-flex flex-wrap gap-2 mb-4">
            {user ? (
              <SaveButton
                resourceId={r.id}
                title={r.title}
                initiallySaved={(saved.data || []).includes(r.id)}
              />
            ) : (
              <Link
                to="/login"
                state={{ from: `/resources/${r.id}` }}
                className="btn btn-sm btn-outline-primary"
              >
                Log in to save this resource
              </Link>
            )}
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary text-dark"
              onClick={() => window.print()}
            >
              Print
            </button>
          </div>
          <p className="lead" style={{ maxWidth: '42rem' }}>
            {r.summary}
          </p>
          <RichText text={r.body} />
          <div className="alert alert-light border mt-4" style={{ maxWidth: '42rem' }}>
            This information is general and isn't a substitute for advice from your own health team.
          </div>
        </article>
      )}
    </div>
  );
}
