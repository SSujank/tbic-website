import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { forumService } from '@/features/community/forumService';
import { useAsync } from '@/lib/useAsync';
import { timeAgo } from '@/lib/format';
import { Loading, PageHeader, StatusBadge, useTitle } from '@/components/ui';
import './AdminForumPage.css';

export default function AdminForumPage() {
  useTitle('Forum moderation');
  const { user } = useAuth();
  const { data, loading, reload } = useAsync(
    () => forumService.getPosts({ includeHidden: true }),
    [],
  );
  const [filter, setFilter] = useState('flagged');
  const [notice, setNotice] = useState('');

  const posts = (data || []).filter((p) =>
    filter === 'flagged' ? p.flagged && !p.hidden : filter === 'hidden' ? p.hidden : true,
  );

  const act = async (fn, msg) => {
    await fn();
    setNotice(msg);
    reload();
  };

  return (
    <div className="page-admin-forum">
      <PageHeader
        title="Forum moderation"
        subtitle="Review reported posts and keep the community safe and kind."
      />
      <div className="pill-tabs mb-3" role="group" aria-label="Show">
        {[
          ['flagged', 'Needs review'],
          ['all', 'All posts'],
          ['hidden', 'Hidden'],
        ].map(([k, label]) => (
          <button
            key={k}
            className={`btn ${filter === k ? 'btn-primary' : 'btn-light border'}`}
            aria-pressed={filter === k}
            onClick={() => setFilter(k)}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {notice && <div className="alert alert-success py-2">{notice}</div>}
      </div>
      {loading && <Loading />}
      {!loading && posts.length === 0 && (
        <div className="card p-4">Nothing to review — all clear.</div>
      )}
      <div className="d-grid gap-3">
        {posts.map((p) => (
          <article key={p.id} className="card">
            <div className="card-body p-4">
              <div className="d-flex flex-wrap justify-content-between gap-2">
                <div className="small text-muted">
                  {p.category} · {p.author.name} · {timeAgo(p.date)} · {p.commentCount} replies
                </div>
                <div className="d-flex gap-1">
                  {p.flagged && !p.hidden && <StatusBadge status="flagged">Reported</StatusBadge>}
                  {p.hidden && <StatusBadge status="hidden" />}
                </div>
              </div>
              <h2 className="h5 mt-2">
                {p.hidden ? p.title : <Link to={`/community/${p.id}`}>{p.title}</Link>}
              </h2>
              <p className="mb-3">{p.body}</p>
              <div className="d-flex flex-wrap gap-2">
                {p.hidden ? (
                  <button
                    className="btn btn-sm btn-outline-success"
                    onClick={() =>
                      act(
                        () => forumService.setHidden(p.id, false, user.name),
                        `"${p.title}" is visible again.`,
                      )
                    }
                  >
                    Restore
                  </button>
                ) : (
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() =>
                      act(
                        () => forumService.setHidden(p.id, true, user.name),
                        `"${p.title}" is now hidden from members.`,
                      )
                    }
                  >
                    Hide
                  </button>
                )}
                {p.flagged && !p.hidden && (
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() =>
                      act(
                        () => forumService.clearFlag(p.id, user.name),
                        `"${p.title}" marked as OK.`,
                      )
                    }
                  >
                    Mark as OK
                  </button>
                )}
                <button
                  className="btn btn-sm btn-link text-danger"
                  onClick={() =>
                    window.confirm(`Permanently delete "${p.title}" and its replies?`) &&
                    act(() => forumService.deletePost(p.id, user.name), `"${p.title}" was deleted.`)
                  }
                >
                  Delete permanently
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
