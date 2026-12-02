import { Link, useParams } from 'react-router-dom';
import { contentService } from '@/features/content/contentService';
import { useAsync } from '@/lib/useAsync';
import { formatLongDate } from '@/lib/format';
import { ErrorAlert, Loading, RichText, useTitle } from '@/components/ui';
import Icon from '@/components/Icon/Icon';
import './NewsArticlePage.css';

export default function NewsArticlePage() {
  const { id } = useParams();
  const { data: n, loading, error } = useAsync(() => contentService.getNewsItem(id), [id]);
  useTitle(n?.title || 'News');
  return (
    <div className="page-news-article container py-5">
      <Link to="/news" className="d-inline-flex align-items-center gap-1 mb-4">
        <Icon name="back" size={18} /> All news
      </Link>
      {loading && <Loading />}
      <ErrorAlert message={error} />
      {n && (
        <article>
          <span className="eyebrow">{n.category}</span>
          <h1 className="mw-42">{n.title}</h1>
          <p className="text-muted">
            {formatLongDate(n.date)} · {n.author}
          </p>
          <p className="lead mw-42">{n.summary}</p>
          <RichText text={n.body} />
        </article>
      )}
    </div>
  );
}
