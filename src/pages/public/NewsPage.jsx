import { Link } from 'react-router-dom';
import { contentService } from '../../services/contentService';
import { useAsync } from '../../services/useAsync';
import { formatDate } from '../../services/format';
import { ErrorAlert, Loading, PageHeader, useTitle } from '../../components/ui';

export default function NewsPage() {
  useTitle('Latest news');
  const { data, loading, error, reload } = useAsync(() => contentService.getNews(), []);
  return (
    <div className="container py-5">
      <PageHeader
        eyebrow="Latest news"
        title="News and updates"
        subtitle="What's happening across The Brain Injury Community."
      />
      {loading && <Loading />}
      <ErrorAlert message={error} onRetry={reload} />
      <div className="row g-3">
        {(data || []).map((n) => (
          <div className="col-md-6 col-lg-4" key={n.id}>
            <article className="card h-100 card-hover">
              <div className="card-body p-4">
                <div className="small text-muted mb-2">
                  {n.category} · {formatDate(n.date)}
                </div>
                <h2 className="h5">
                  <Link
                    to={`/news/${n.id}`}
                    className="stretched-link text-dark text-decoration-none"
                  >
                    {n.title}
                  </Link>
                </h2>
                <p className="text-muted mb-0">{n.summary}</p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}
