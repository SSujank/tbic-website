// Site search across events, news and resources. Later: GET /api/v1/search?q=
import { db } from '@/lib/mockDb';
import { mockRequest } from '@/lib/mockApi';

const matches = (q, ...fields) => fields.join(' ').toLowerCase().includes(q);

export const searchService = {
  search: (query) =>
    mockRequest(() => {
      const q = query.trim().toLowerCase();
      if (!q) return [];
      const events = db
        .all('events')
        .filter(
          (e) =>
            e.status === 'published' &&
            matches(q, e.title, e.venue, e.address, e.type, e.description),
        )
        .map((e) => ({
          type: 'Event',
          id: e.id,
          title: e.title,
          text: `${e.venue}, ${e.address}`,
          to: `/events/${e.id}`,
          date: e.date,
        }));
      const news = db
        .all('news')
        .filter((n) => n.status === 'published' && matches(q, n.title, n.summary, n.body))
        .map((n) => ({
          type: 'News',
          id: n.id,
          title: n.title,
          text: n.summary,
          to: `/news/${n.id}`,
          date: n.date,
        }));
      const resources = db
        .all('resources')
        .filter((r) => r.status === 'published' && matches(q, r.title, r.summary, r.body))
        .map((r) => ({
          type: 'Resource',
          id: r.id,
          title: r.title,
          text: r.summary,
          to: `/resources/${r.id}`,
          date: r.date,
        }));
      return [...events, ...resources, ...news];
    }, 200),
};
