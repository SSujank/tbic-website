import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { forumService } from '../../services/forumService';
import { useAsync } from '../../services/useAsync';
import { initials, timeAgo } from '../../services/format';
import { ErrorAlert, Loading, useTitle } from '../../components/ui';
import Icon from '../../components/Icon';

export default function PostPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data: p, loading, error, reload } = useAsync(() => forumService.getPost(id), [id]);
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(false);
  const [reported, setReported] = useState(false);
  useTitle(p?.title || 'Community forum');

  const send = async (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setBusy(true);
    await forumService.addComment(user, id, reply);
    setReply('');
    await reload();
    setBusy(false);
  };

  const report = async () => {
    if (!window.confirm('Report this post to the TBIC team for review?')) return;
    await forumService.flagPost(id);
    setReported(true);
  };

  return (
    <div className="container py-5" style={{ maxWidth: '52rem' }}>
      <Link to="/community" className="d-inline-flex align-items-center gap-1 mb-4">
        <Icon name="back" size={18} /> Community forum
      </Link>
      {loading && <Loading />}
      <ErrorAlert message={error} />
      {p && (
        <>
          <article className="card mb-4">
            <div className="card-body p-4">
              <span className="eyebrow">{p.category}</span>
              <h1 className="h2">{p.title}</h1>
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="avatar" aria-hidden="true">
                  {initials(p.author.name)}
                </span>
                <span>
                  <strong>{p.author.name}</strong>
                  <span className="d-block small text-muted">{timeAgo(p.date)}</span>
                </span>
              </div>
              <p className="fs-5" style={{ whiteSpace: 'pre-line' }}>
                {p.body}
              </p>
              <div className="d-flex flex-wrap gap-2">
                {p.author.id !== user.id && (
                  <Link
                    to={`/dashboard/messages/new?to=${p.author.id}`}
                    className="btn btn-sm btn-outline-primary"
                  >
                    Message {p.author.name.split(' ')[0]}
                  </Link>
                )}
                {p.author.id !== user.id &&
                  (reported ? (
                    <span className="small text-muted align-self-center" role="status">
                      Thanks — our team will review this post.
                    </span>
                  ) : (
                    <button className="btn btn-sm btn-link text-danger" onClick={report}>
                      <Icon name="flag" size={16} /> Report post
                    </button>
                  ))}
              </div>
            </div>
          </article>

          <h2 className="h5 mb-3">
            {p.comments.length} {p.comments.length === 1 ? 'reply' : 'replies'}
          </h2>
          <ol className="list-unstyled d-grid gap-3 mb-4">
            {p.comments.map((c) => (
              <li key={c.id} className="card">
                <div className="card-body d-flex gap-3">
                  <span className="avatar" aria-hidden="true">
                    {initials(c.author.name)}
                  </span>
                  <div>
                    <div>
                      <strong>{c.author.name}</strong>{' '}
                      <span className="small text-muted">· {timeAgo(c.date)}</span>
                    </div>
                    <p className="mb-0" style={{ whiteSpace: 'pre-line' }}>
                      {c.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <form className="card p-4" onSubmit={send}>
            <label htmlFor="reply" className="form-label fw-semibold">
              Write a reply
            </label>
            <textarea
              id="reply"
              rows="3"
              className="form-control mb-3"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              maxLength={1000}
            />
            <button
              type="submit"
              className="btn btn-primary align-self-start"
              disabled={busy || !reply.trim()}
            >
              {busy ? 'Posting…' : 'Post reply'}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
