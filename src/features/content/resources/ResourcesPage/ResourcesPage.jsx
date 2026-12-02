import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { contentService } from '@/features/content/contentService';
import { useAsync } from '@/lib/useAsync';
import { ErrorAlert, Loading, useTitle } from '@/components/ui';
import SaveButton from '@/features/content/resources/SaveButton/SaveButton';
import PageHero from '@/components/PageHero/PageHero';
import './ResourcesPage.css';

export default function ResourcesPage() {
  useTitle('Resources');
  const { user } = useAuth();
  const resources = useAsync(() => contentService.getResources(), []);
  const categories = useAsync(() => contentService.getCategories(), []);
  const saved = useAsync(
    () => (user ? contentService.getSavedIds(user.id) : Promise.resolve([])),
    [user?.id],
  );
  const [cat, setCat] = useState('all');
  const [search, setSearch] = useState('');

  const list = (resources.data || []).filter(
    (r) =>
      (cat === 'all' || r.categoryId === Number(cat)) &&
      `${r.title} ${r.summary}`.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className="page-resources">
      <PageHero
        title="Resources"
        lead="Practical guides and articles for people living with brain injury, carers and service providers."
        image="/images/fast-stroke-signs.jpg"
        imageAlt="Learn the F.A.S.T. signs of stroke poster"
      />
      <div className="container pb-5">
      <div className="row g-2 mb-4">
        <div className="col-md-6">
          <label htmlFor="res-search" className="visually-hidden">
            Search resources
          </label>
          <input
            id="res-search"
            type="search"
            className="form-control"
            placeholder="Search resources"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <label htmlFor="res-cat" className="visually-hidden">
            Category
          </label>
          <select
            id="res-cat"
            className="form-select"
            value={cat}
            onChange={(e) => setCat(e.target.value)}
          >
            <option value="all">All topics</option>
            {(categories.data || []).map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {resources.loading && <Loading />}
      <ErrorAlert message={resources.error} onRetry={resources.reload} />
      {!resources.loading && (
        <p className="text-muted" aria-live="polite">
          {list.length} {list.length === 1 ? 'resource' : 'resources'}
          {!user && (
            <>
              {' · '}
              <Link to="/login">Log in</Link> to save resources to your dashboard.
            </>
          )}
        </p>
      )}
      <div className="row g-3">
        {list.map((r) => (
          <div className="col-md-6 col-lg-4" key={r.id}>
            <article className="card h-100 card-hover">
              <div className="card-body p-4 d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                  <span className="small text-muted">
                    {r.category} · {r.format} · {r.minutes} min read
                  </span>
                </div>
                <h2 className="h5">
                  <Link to={`/resources/${r.id}`} className="text-dark text-decoration-none">
                    {r.title}
                  </Link>
                </h2>
                <p className="text-muted">{r.summary}</p>
                <div className="d-flex gap-2 mt-auto">
                  <Link to={`/resources/${r.id}`} className="btn btn-outline-primary btn-sm">
                    Read<span className="visually-hidden"> {r.title}</span>
                  </Link>
                  {user && (
                    <SaveButton
                      resourceId={r.id}
                      title={r.title}
                      initiallySaved={(saved.data || []).includes(r.id)}
                    />
                  )}
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}
