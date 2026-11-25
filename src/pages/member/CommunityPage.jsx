// Community forum (FR-15): members share stories and ask questions.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { forumService, FORUM_CATEGORIES } from '../../services/forumService';
import { useAsync } from '../../services/useAsync';
import { initials, timeAgo } from '../../services/format';
import { ErrorAlert, Field, fieldProps, Loading, PageHeader, useTitle } from '../../components/ui';
import { focusFirstError, required, validate } from '../../components/validation';

function NewPostForm({ onPosted, onCancel }) {
  const { user } = useAuth();
  const [values, setValues] = useState({ title: '', category: FORUM_CATEGORIES[0], body: '' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });
  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values, {
      title: [required('Please add a short title.')],
      body: [
        required('Please write your post.'),
        [(v) => v.trim().length >= 20, 'Please write a little more (at least 20 characters).'],
      ],
    });
    setErrors(errs);
    focusFirstError(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    await forumService.createPost(user, values);
    onPosted();
  };
  return (
    <form className="card p-4 mb-4" onSubmit={onSubmit} noValidate>
      <h2 className="h5">Start a new discussion</h2>
      <div className="row">
        <div className="col-md-8">
          <Field id="title" label="Title" error={errors.title}>
            <input
              className={`form-control ${errors.title ? 'is-invalid' : ''}`}
              value={values.title}
              onChange={onChange}
              maxLength={120}
              {...fieldProps('title', errors)}
            />
          </Field>
        </div>
        <div className="col-md-4">
          <Field id="category" label="Topic">
            <select
              className="form-select"
              value={values.category}
              onChange={onChange}
              {...fieldProps('category', errors)}
            >
              {FORUM_CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
        </div>
      </div>
      <Field
        id="body"
        label="Your post"
        error={errors.body}
        hint="Share only what you're comfortable with. Posts are visible to logged-in members."
      >
        <textarea
          rows="5"
          className={`form-control ${errors.body ? 'is-invalid' : ''}`}
          value={values.body}
          onChange={onChange}
          {...fieldProps('body', errors)}
        />
      </Field>
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? 'Posting…' : 'Post'}
        </button>
        <button type="button" className="btn btn-outline-secondary text-dark" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default function CommunityPage() {
  useTitle('Community forum');
  const { data, loading, error, reload } = useAsync(() => forumService.getPosts(), []);
  const [writing, setWriting] = useState(false);
  const [cat, setCat] = useState('All');
  const [posted, setPosted] = useState(false);
  const posts = (data || []).filter((p) => cat === 'All' || p.category === cat);

  return (
    <div className="container py-5">
      <PageHeader
        eyebrow="Members only"
        title="Community forum"
        subtitle="Share your story, ask a question, and connect with people who understand."
      >
        {!writing && (
          <button className="btn btn-primary" onClick={() => setWriting(true)}>
            Start a discussion
          </button>
        )}
      </PageHeader>
      {posted && (
        <div className="alert alert-success" role="status">
          Your post is live. Thanks for sharing!
        </div>
      )}
      {writing && (
        <NewPostForm
          onPosted={() => {
            setWriting(false);
            setPosted(true);
            reload();
          }}
          onCancel={() => setWriting(false)}
        />
      )}
      <div className="pill-tabs mb-4" role="group" aria-label="Filter by topic">
        {['All', ...FORUM_CATEGORIES].map((c) => (
          <button
            key={c}
            className={`btn btn-sm ${cat === c ? 'btn-primary' : 'btn-light border'}`}
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>
      {loading && <Loading />}
      <ErrorAlert message={error} onRetry={reload} />
      <div className="d-grid gap-3">
        {posts.map((p) => (
          <article className="card card-hover" key={p.id}>
            <div className="card-body p-4 d-flex gap-3">
              <span className="avatar d-none d-sm-inline-flex" aria-hidden="true">
                {initials(p.author.name)}
              </span>
              <div className="flex-grow-1 overflow-hidden">
                <div className="small text-muted mb-1">
                  {p.category} · {p.author.name} · {timeAgo(p.date)}
                </div>
                <h2 className="h5 mb-1">
                  <Link
                    to={`/community/${p.id}`}
                    className="stretched-link text-dark text-decoration-none"
                  >
                    {p.title}
                  </Link>
                </h2>
                <p className="mb-1 text-muted text-truncate" style={{ maxWidth: '48rem' }}>
                  {p.body}
                </p>
                <div className="small">
                  {p.commentCount} {p.commentCount === 1 ? 'reply' : 'replies'}
                </div>
              </div>
            </div>
          </article>
        ))}
        {!loading && posts.length === 0 && <p>No posts in this topic yet — why not start one?</p>}
      </div>
    </div>
  );
}
