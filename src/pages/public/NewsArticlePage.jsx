import { Link, useParams } from 'react-router-dom';
import { contentService } from '../../services/contentService';
import { useAsync } from '../../services/useAsync';
import { formatLongDate } from '../../services/format';
import { ErrorAlert, Loading, RichText, useTitle } from '../../components/ui';
import Icon from '../../components/Icon';

export default function NewsArticlePage() {
  const { id } = useParams();
  const { data: n, loading, error } = useAsync(() => contentService.getNewsItem(id), [id]);
  useTitle(n?.title || 'News');
  return (
    <div className="container py-5">
      <Link to="/news" className="d-inline-flex align-items-center gap-1 mb-4">
        <Icon name="back" size={18} /> All news
      </Link>
      {loading && <Loading />}
      <ErrorAlert message={error} />
      {n && (
        <article>
          <span className="eyebrow">{n.category}</span>
          <h1 style={{ maxWidth: '42rem' }}>{n.title}</h1>
          <p className="text-muted">
            {formatLongDate(n.date)} · {n.author}
          </p>
          <p className="lead" style={{ maxWidth: '42rem' }}>
            {n.summary}
          </p>
          <RichText text={n.body} />
        </article>
      )}
    </div>
  );
}
