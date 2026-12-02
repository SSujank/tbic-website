import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { messagesService } from '@/features/messages/messagesService';
import { useAsync } from '@/lib/useAsync';
import { timeAgo } from '@/lib/format';
import { EmptyState, Loading, PageHeader, useTitle } from '@/components/ui';
import Avatar from '@/components/Avatar/Avatar';
import './MessagesPage.css';

export default function MessagesPage() {
  useTitle('Messages');
  const { user } = useAuth();
  const { data, loading } = useAsync(() => messagesService.getConversations(user.id), [user.id]);
  return (
    <div className="page-messages">
      <PageHeader
        title="Messages"
        subtitle="Private conversations with other members and the TBIC team."
      >
        <Link to="/dashboard/messages/new" className="btn btn-primary">
          New message
        </Link>
      </PageHeader>
      {loading && <Loading />}
      {!loading && data.length === 0 && (
        <EmptyState
          title="No messages yet"
          text="Say hello to another member, or ask the TBIC team a question."
          actionTo="/dashboard/messages/new"
          actionLabel="Start a conversation"
        />
      )}
      {!loading && data.length > 0 && (
        <ul className="list-unstyled card mb-0">
          {data.map((c, i) => (
            <li key={c.other.id} className={i ? 'border-top' : ''}>
              <Link
                to={`/dashboard/messages/${c.other.id}`}
                className="d-flex align-items-center gap-3 p-3 p-md-4 text-decoration-none text-body"
              >
                <Avatar name={c.other.name} />
                <span className="flex-grow-1 overflow-hidden">
                  <span className="d-flex justify-content-between gap-2">
                    <span className={`${c.unread ? 'fw-bold' : 'fw-semibold'}`}>
                      {c.other.name}
                    </span>
                    <span className="small text-muted text-nowrap">{timeAgo(c.last.date)}</span>
                  </span>
                  <span className="d-block text-muted text-truncate">
                    {c.last.fromId === user.id ? 'You: ' : ''}
                    {c.last.body}
                  </span>
                </span>
                {c.unread > 0 && <span className="status-badge new">{c.unread} new</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
