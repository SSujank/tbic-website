import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { messagesService } from '../../services/messagesService';
import { useAsync } from '../../services/useAsync';
import { formatDateTime, initials } from '../../services/format';
import { ErrorAlert, Loading, useTitle } from '../../components/ui';
import Icon from '../../components/Icon';

export default function ConversationPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data, loading, error, reload } = useAsync(
    () => messagesService.getThread(user.id, id),
    [user.id, id],
  );
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const endRef = useRef(null);
  useTitle(data ? `Messages with ${data.other.name}` : 'Messages');

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [data]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSending(true);
    await messagesService.send(user, id, text);
    setText('');
    await reload();
    setSending(false);
  };

  return (
    <>
      <Link to="/dashboard/messages" className="d-inline-flex align-items-center gap-1 mb-3">
        <Icon name="back" size={18} /> All messages
      </Link>
      {loading && <Loading />}
      <ErrorAlert message={error} />
      {data && (
        <div className="card">
          <div className="card-header bg-white d-flex align-items-center gap-3 p-3">
            <span className="avatar" aria-hidden="true">
              {initials(data.other.name)}
            </span>
            <div>
              <h1 className="h5 mb-0">{data.other.name}</h1>
              {data.other.bio && <div className="small text-muted">{data.other.bio}</div>}
            </div>
          </div>
          <div className="card-body section-sand" style={{ maxHeight: '28rem', overflowY: 'auto' }}>
            {data.thread.length === 0 && <p className="text-muted">No messages yet — say hello!</p>}
            <ol className="list-unstyled d-grid gap-3 mb-0" aria-label="Conversation">
              {data.thread.map((m) => (
                <li
                  key={m.id}
                  className={`message-bubble ${m.fromId === user.id ? 'mine' : 'theirs'}`}
                >
                  <span className="visually-hidden">
                    {m.fromId === user.id ? 'You' : data.other.name} said:{' '}
                  </span>
                  {m.body}
                  <div
                    className={`small mt-1 ${m.fromId === user.id ? 'opacity-75' : 'text-muted'}`}
                  >
                    {formatDateTime(m.date)}
                  </div>
                </li>
              ))}
            </ol>
            <div ref={endRef} />
          </div>
          <form className="card-footer bg-white p-3 d-flex gap-2" onSubmit={send}>
            <label htmlFor="reply" className="visually-hidden">
              Write a message to {data.other.name}
            </label>
            <textarea
              id="reply"
              rows="2"
              className="form-control"
              placeholder="Write a message…"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={1000}
            />
            <button
              type="submit"
              className="btn btn-primary align-self-end"
              disabled={sending || !text.trim()}
            >
              {sending ? 'Sending…' : 'Send'}
            </button>
          </form>
        </div>
      )}
    </>
  );
}
