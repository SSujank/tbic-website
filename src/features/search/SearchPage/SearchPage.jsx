import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { searchService } from '@/features/search/searchService';
import { formatDate } from '@/lib/format';
import { Loading, PageHeader, useTitle } from '@/components/ui';
import './SearchPage.css';

export default function SearchPage() {
  useTitle('Search');
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const [text, setText] = useState(q);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    if (!q) return;
    setLoading(true);
    searchService.search(q).then((r) => {
      if (active) {
        setResults(r);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [q]);

  return (
    <div className="page-search container py-5 mw-52">
      <PageHeader
        eyebrow="Search"
        title="Search the site"
        subtitle="Find events, resources and news."
      />
      <form
        role="search"
        className="d-flex gap-2 mb-4"
        onSubmit={(e) => {
          e.preventDefault();
          setParams(text.trim() ? { q: text.trim() } : {});
        }}
      >
        <label htmlFor="q" className="visually-hidden">
          Search for
        </label>
        <input
          id="q"
          type="search"
          className="form-control form-control-lg"
          placeholder="e.g. fatigue, picnic, Ballina"
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoFocus
        />
        <button className="btn btn-primary btn-lg" type="submit">
          Search
        </button>
      </form>

      {loading && <Loading label="Searching…" />}
      {q && !loading && results && (
        <section aria-live="polite">
          <p className="text-muted">
            {results.length} {results.length === 1 ? 'result' : 'results'} for “{q}”
          </p>
          {results.length === 0 && (
            <p>
              Try a different word, or browse <Link to="/events">events</Link> and{' '}
              <Link to="/resources">resources</Link>.
            </p>
          )}
          <ul className="list-unstyled d-grid gap-3">
            {results.map((r) => (
              <li key={`${r.type}-${r.id}`} className="card card-hover">
                <div className="card-body">
                  <span className="status-badge past me-2">{r.type}</span>
                  <span className="small text-muted">{formatDate(r.date)}</span>
                  <h2 className="h5 mt-2 mb-1">
                    <Link to={r.to} className="stretched-link text-dark text-decoration-none">
                      {r.title}
                    </Link>
                  </h2>
                  <p className="mb-0 text-muted">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
