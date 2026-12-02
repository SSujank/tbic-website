// In-app notifications. Later: /api/v1/notifications
import { db } from '@/lib/mockDb';
import { mockRequest } from '@/lib/mockApi';

export const notificationsService = {
  getMine: (userId) =>
    mockRequest(
      () =>
        db
          .all('notifications')
          .filter((n) => n.userId === userId)
          .sort((a, b) => b.date.localeCompare(a.date)),
      100,
    ),
  markAllRead: (userId) =>
    mockRequest(() => {
      db.all('notifications')
        .filter((n) => n.userId === userId && !n.read)
        .forEach((n) => db.update('notifications', n.id, { read: true }));
      return true;
    }, 50),
};
