import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { contentService } from '../../services/contentService';
import { useAsync } from '../../services/useAsync';
import { formatDate } from '../../services/format';
import { ErrorAlert, Loading, PageHeader, StatusBadge, useTitle } from '../../components/ui';

function Categories() {
  const { data, reload } = useAsync(() => contentService.getCategories(), []);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const add = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await contentService.addCategory(name);
    setName('');
    reload();
  };
  const remove = async (c) => {
    setError('');
    try {
      await contentService.removeCategory(c.id);
      reload();
    } catch (err) {
      setError(err.message);
    }
  };
  return (
    <div className="card p-4 mt-4">
      <h2 className="h5">Resource categories</h2>
      <ErrorAlert message={error} />
      <ul className="list-unstyled d-flex flex-wrap gap-2">
        {(data || []).map((c) => (
          <li
            key={c.id}
            className="border rounded-pill ps-3 pe-1 py-1 d-flex align-items-center gap-2 bg-white"
          >
            {c.name}
            <button
              className="btn btn-sm btn-link text-danger p-1"
              style={{ minHeight: 0 }}
              onClick={() => remove(c)}
              aria-label={`Delete category ${c.name}`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <form className="d-flex gap-2" onSubmit={add} style={{ maxWidth: '28rem' }}>
        <label htmlFor="new-cat" className="visually-hidden">
          New category name
        </label>
        <input
          id="new-cat"
          className="form-control"
          placeholder="New category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="btn btn-outline-primary text-nowrap" type="submit">
          Add
        </button>
      </form>
    </div>
  );
}

export default function AdminContentPage() {
  useTitle('Content & resources');
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const kind = params.get('tab') === 'resources' ? 'resources' : 'news';
  const news = useAsync(() => contentService.getNews({ includeDrafts: true }), []);
  const resources = useAsync(() => contentService.getResources({ includeDrafts: true }), []);
  const current = kind === 'news' ? news : resources;
  const [notice, setNotice] = useState('');

  const remove = async (item) => {
    if (!window.confirm(`Delete "${item.title}"? This can't be undone.`)) return;
    await contentService.remove(kind, item.id, user.name);
    setNotice(`"${item.title}" was deleted.`);
    current.reload();
  };

  const togglePublish = async (item) => {
    await contentService.save(
      kind,
      { ...item, status: item.status === 'published' ? 'draft' : 'published' },
      user.name,
    );
    current.reload();
  };

  return (
    <>
      <PageHeader
        title="Content & resources"
        subtitle="Create, edit, publish and remove news articles and library resources."
      >
        <Link to={`/admin/content/${kind}/new`} className="btn btn-secondary">
          + New {kind === 'news' ? 'article' : 'resource'}
        </Link>
      </PageHeader>
      <div className="pill-tabs mb-3" role="group" aria-label="Content type">
        {[
          ['news', 'News articles'],
          ['resources', 'Resource library'],
        ].map(([k, label]) => (
          <button
            key={k}
            className={`btn ${kind === k ? 'btn-primary' : 'btn-light border'}`}
            aria-pressed={kind === k}
            onClick={() => setParams(k === 'news' ? {} : { tab: k })}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {notice && <div className="alert alert-success py-2">{notice}</div>}
      </div>
      {current.loading && <Loading />}
      <ErrorAlert message={current.error} />
      {current.data && (
        <div className="card">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col">Title</th>
                  <th scope="col">{kind === 'news' ? 'Category' : 'Topic'}</th>
                  <th scope="col">Date</th>
                  <th scope="col">Status</th>
                  <th scope="col">
                    <span className="visually-hidden">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {current.data.map((item) => (
                  <tr key={item.id}>
                    <td className="fw-semibold">{item.title}</td>
                    <td>{item.category}</td>
                    <td className="text-nowrap">{formatDate(item.date)}</td>
                    <td>
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="text-end text-nowrap">
                      <Link
                        className="btn btn-sm btn-outline-primary me-1"
                        to={`/admin/content/${kind}/${item.id}`}
                      >
                        Edit<span className="visually-hidden"> {item.title}</span>
                      </Link>
                      <button
                        className="btn btn-sm btn-outline-primary me-1"
                        onClick={() => togglePublish(item)}
                      >
                        {item.status === 'published' ? 'Unpublish' : 'Publish'}
                        <span className="visually-hidden"> {item.title}</span>
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => remove(item)}
                      >
                        Delete<span className="visually-hidden"> {item.title}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {kind === 'resources' && <Categories />}
    </>
  );
}
