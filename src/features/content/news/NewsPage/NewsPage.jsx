import { Link } from 'react-router-dom';
import { contentService } from '@/features/content/contentService';
import { useAsync } from '@/lib/useAsync';
import { formatDate } from '@/lib/format';
import { ErrorAlert, Loading, useTitle } from '@/components/ui';
import PageHero from '@/components/PageHero/PageHero';
import './NewsPage.css';

export default function NewsPage() {
  useTitle('Latest news');
  const { data, loading, error, reload } = useAsync(() => contentService.getNews(), []);
  return (
    <div className="page-news">
      <PageHero
        title="Latest News"
        lead="What's happening across The Brain Injury Community — events, awards and updates."
        image="/images/expo-stand.jpg"
        imageAlt="TBIC volunteers at their stand at a disability expo"
      />
      <div className="container pb-5">
      {loading && <Loading />}
      <ErrorAlert message={error} onRetry={reload} />
      <div className="row g-3">
        {(data || []).map((n) => (
          <div className="col-md-6 col-lg-4" key={n.id}>
            <article className="card h-100 card-hover">
              {n.image && (
                <div className="card-photo">
                  <img src={n.image} alt="" loading="lazy" />
                  <span className="photo-tag">{n.category}</span>
                </div>
              )}
              <div className="card-body p-4">
                <div className="small text-muted mb-2">
                  {n.category} · {formatDate(n.date)}
                </div>
                <h2 className="h5">
                  <Link
                    to={`/news/${n.id}`}
                    className="stretched-link news-card-link"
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
    </div>
  );
}
