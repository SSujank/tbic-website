// Member-to-member messages. Later: /api/v1/messages
import { db, notify, nowISO } from '@/lib/mockDb';
import { mockRequest } from '@/lib/mockApi';
import { publicUser } from '@/features/auth/authService';

export const messagesService = {
  // One entry per person the user has talked to, newest first
  getConversations: (userId) =>
    mockRequest(() => {
      const mine = db.all('messages').filter((m) => m.fromId === userId || m.toId === userId);
      const byOther = new Map();
      for (const m of mine.sort((a, b) => b.date.localeCompare(a.date))) {
        const otherId = m.fromId === userId ? m.toId : m.fromId;
        if (!byOther.has(otherId)) byOther.set(otherId, { last: m, unread: 0 });
        if (m.toId === userId && !m.read) byOther.get(otherId).unread += 1;
      }
      return [...byOther.entries()].map(([otherId, info]) => ({
        other: publicUser(db.find('users', otherId)),
        ...info,
      }));
    }),

  getThread: (userId, otherId) =>
    mockRequest(() => {
      const other = db.find('users', otherId);
      if (!other) throw new Error('That member could not be found.');
      const thread = db
        .all('messages')
        .filter(
          (m) =>
            (m.fromId === userId && m.toId === other.id) ||
            (m.fromId === other.id && m.toId === userId),
        )
        .sort((a, b) => a.date.localeCompare(b.date));
      thread
        .filter((m) => m.toId === userId && !m.read)
        .forEach((m) => db.update('messages', m.id, { read: true }));
      return { other: publicUser(other), thread };
    }),

  send: (from, toId, body) =>
    mockRequest(() => {
      const msg = db.insert('messages', {
        fromId: from.id,
        toId: Number(toId),
        body: body.trim(),
        date: nowISO(),
        read: false,
      });
      notify(Number(toId), `New message from ${from.name}.`, `/dashboard/messages/${from.id}`);
      return msg;
    }),

  unreadCount: (userId) =>
    mockRequest(() => db.all('messages').filter((m) => m.toId === userId && !m.read).length, 50),

  // People a member can start a conversation with
  getContacts: (userId) =>
    mockRequest(() =>
      db
        .all('users')
        .filter((u) => u.id !== userId && u.active && u.showInDirectory !== false)
        .map(publicUser)
        .sort((a, b) => (a.id === 7 ? -1 : b.id === 7 ? 1 : a.name.localeCompare(b.name))),
    ),
};
