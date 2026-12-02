// Create or edit a news article or a library resource (FR-18, FR-19).
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { contentService } from '@/features/content/contentService';
import { useAsync } from '@/lib/useAsync';
import { ErrorAlert, Field, fieldProps, Loading, useTitle } from '@/components/ui';
import { focusFirstError, required, validate } from '@/components/ui/validation';
import './AdminContentEditorPage.css';

const NEWS_CATS = ['Updates', 'Events', 'Workshops', 'Get involved', 'Stories'];
const FORMATS = ['Article', 'PDF guide', 'Video', 'Checklist'];

export default function AdminContentEditorPage() {
  const { kind, id } = useParams();
  const isNews = kind === 'news';
  const isNew = id === 'new';
  const { user } = useAuth();
  const navigate = useNavigate();
  const cats = useAsync(() => contentService.getCategories(), []);
  const [values, setValues] = useState(
    isNews
      ? {
          title: '',
          category: 'Updates',
          summary: '',
          body: '',
          status: 'draft',
          author: user.name,
        }
      : {
          title: '',
          categoryId: 1,
          format: 'Article',
          minutes: 5,
          summary: '',
          body: '',
          status: 'draft',
        },
  );
  const [loading, setLoading] = useState(!isNew);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [attachment, setAttachment] = useState(null);
  useTitle(`${isNew ? 'New' : 'Edit'} ${isNews ? 'article' : 'resource'}`);

  useEffect(() => {
    if (isNew) return;
    (isNews ? contentService.getNewsItem(id) : contentService.getResource(id))
      .then(setValues)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id, isNew, isNews]);

  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const save = async (status) => {
    const errs = validate(values, {
      title: [required('Please add a title.')],
      summary: [required('Please add a one-sentence summary.')],
      body: [
        required('Please add the main text.'),
        [(v) => v.trim().length >= 40, 'Please write at least 40 characters.'],
      ],
    });
    setErrors(errs);
    focusFirstError(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    // eslint-disable-next-line no-unused-vars
    const { category, ...rest } = values;
    const item = isNews
      ? { ...values, status }
      : {
          ...rest,
          categoryId: Number(values.categoryId),
          minutes: Number(values.minutes),
          status,
          attachment: attachment?.name || values.attachment || '',
        };
    await contentService.save(kind, item, user.name);
    navigate(`/admin/content${isNews ? '' : '?tab=resources'}`);
  };

  if (loading) return <Loading />;

  return (
    <div className="page-admin-content-editor mw-52">
      <Link to={`/admin/content${isNews ? '' : '?tab=resources'}`} className="d-inline-block mb-3">
        ← Back to content
      </Link>
      <h1 className="h2">
        {isNew ? 'New' : 'Edit'} {isNews ? 'news article' : 'resource'}
      </h1>
      <ErrorAlert message={error} />
      <form
        className="card p-4"
        onSubmit={(e) => {
          e.preventDefault();
          save('published');
        }}
        noValidate
      >
        <Field id="title" label="Title" error={errors.title}>
          <input
            className={`form-control ${errors.title ? 'is-invalid' : ''}`}
            value={values.title}
            onChange={onChange}
            {...fieldProps('title', errors)}
          />
        </Field>
        <div className="row">
          {isNews ? (
            <div className="col-md-6">
              <Field id="category" label="Category">
                <select
                  className="form-select"
                  value={values.category}
                  onChange={onChange}
                  {...fieldProps('category', errors)}
                >
                  {NEWS_CATS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Field>
            </div>
          ) : (
            <>
              <div className="col-md-5">
                <Field id="categoryId" label="Topic">
                  <select
                    className="form-select"
                    value={values.categoryId}
                    onChange={onChange}
                    {...fieldProps('categoryId', errors)}
                  >
                    {(cats.data || []).map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <div className="col-6 col-md-4">
                <Field id="format" label="Format">
                  <select
                    className="form-select"
                    value={values.format}
                    onChange={onChange}
                    {...fieldProps('format', errors)}
                  >
                    {FORMATS.map((f) => (
                      <option key={f}>{f}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <div className="col-6 col-md-3">
                <Field id="minutes" label="Reading time (min)">
                  <input
                    type="number"
                    min="1"
                    className="form-control"
                    value={values.minutes}
                    onChange={onChange}
                    {...fieldProps('minutes', errors)}
                  />
                </Field>
              </div>
            </>
          )}
        </div>
        <Field
          id="summary"
          label="Summary"
          error={errors.summary}
          hint="One sentence shown on cards and in search results."
        >
          <input
            className={`form-control ${errors.summary ? 'is-invalid' : ''}`}
            value={values.summary}
            onChange={onChange}
            maxLength={200}
            {...fieldProps('summary', errors)}
          />
        </Field>
        <Field
          id="body"
          label="Main text"
          error={errors.body}
          hint='Leave a blank line between paragraphs. Start a line with "## " for a sub-heading. Use plain, short sentences.'
        >
          <textarea
            rows="12"
            className={`form-control ${errors.body ? 'is-invalid' : ''}`}
            value={values.body}
            onChange={onChange}
            {...fieldProps('body', errors)}
          />
        </Field>
        {!isNews && (
          <Field
            id="attachment"
            label="Attach a file (PDF, image or video)"
            hint={
              values.attachment
                ? `Current file: ${values.attachment}`
                : 'Optional. Files will be uploaded to secure storage once the backend is connected.'
            }
          >
            <input
              id="attachment"
              type="file"
              className="form-control"
              accept=".pdf,image/*,video/*"
              onChange={(e) => setAttachment(e.target.files[0] || null)}
            />
          </Field>
        )}
        <p className="small text-muted">
          If this includes a member's story or photo, make sure you have their written consent
          before publishing.
        </p>
        <div className="d-flex flex-wrap gap-2">
          <button type="submit" className="btn btn-secondary" disabled={busy}>
            Publish
          </button>
          <button
            type="button"
            className="btn btn-outline-primary"
            disabled={busy}
            onClick={() => save('draft')}
          >
            Save as draft
          </button>
          <Link
            to={`/admin/content${isNews ? '' : '?tab=resources'}`}
            className="btn btn-outline-secondary text-dark"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
