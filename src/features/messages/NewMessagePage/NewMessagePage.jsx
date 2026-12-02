import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { messagesService } from '@/features/messages/messagesService';
import { useAsync } from '@/lib/useAsync';
import { Field, PageHeader, useTitle } from '@/components/ui';
import './NewMessagePage.css';

export default function NewMessagePage() {
  useTitle('New message');
  const { user } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const contacts = useAsync(() => messagesService.getContacts(user.id), [user.id]);
  const [to, setTo] = useState(params.get('to') || '7');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (body.trim().length < 2) {
      setError('Please write your message.');
      document.getElementById('body')?.focus();
      return;
    }
    setBusy(true);
    await messagesService.send(user, to, body);
    navigate(`/dashboard/messages/${to}`);
  };

  return (
    <div className="page-new-message mw-42">
      <PageHeader
        title="New message"
        subtitle="Messages are private between you and the person you write to."
      />
      <form className="card p-4" onSubmit={onSubmit} noValidate>
        <Field id="to" label="To">
          <select
            id="to"
            className="form-select"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          >
            {(contacts.data || []).map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
                {c.suburb ? ` — ${c.suburb}` : ''}
              </option>
            ))}
          </select>
        </Field>
        <Field id="body" label="Message" error={error}>
          <textarea
            id="body"
            rows="5"
            className={`form-control ${error ? 'is-invalid' : ''}`}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            maxLength={1000}
            aria-describedby={error ? 'body-error' : undefined}
          />
        </Field>
        <p className="small text-muted">
          Please be kind. Messages that break our community guidelines can be reported to the TBIC
          team.
        </p>
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? 'Sending…' : 'Send message'}
          </button>
          <Link to="/dashboard/messages" className="btn btn-outline-secondary text-dark">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
