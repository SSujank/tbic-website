// News, resources, categories and saved resources. Later: /api/v1/news, /resources, /saved-resources
import { db, logActivity } from '@/lib/mockDb';
import { mockRequest } from '@/lib/mockApi';
import { todayISO } from '@/lib/format';

const byDateDesc = (a, b) => b.date.localeCompare(a.date);
const withCategory = (r) => ({
  ...r,
  category: (db.find('categories', r.categoryId) || {}).name || 'General',
});

export const contentService = {
  // ----- News -----
  getNews: ({ includeDrafts = false } = {}) =>
    mockRequest(() =>
      db
        .all('news')
        .filter((n) => includeDrafts || n.status === 'published')
        .sort(byDateDesc),
    ),
  getNewsItem: (id) =>
    mockRequest(() => {
      const n = db.find('news', id);
      if (!n) throw new Error('Sorry, we couldn’t find that article.');
      return n;
    }),

  // ----- Resources -----
  getCategories: () => mockRequest(() => db.all('categories')),
  getResources: ({ includeDrafts = false } = {}) =>
    mockRequest(() =>
      db
        .all('resources')
        .filter((r) => includeDrafts || r.status === 'published')
        .map(withCategory)
        .sort(byDateDesc),
    ),
  getResource: (id) =>
    mockRequest(() => {
      const r = db.find('resources', id);
      if (!r) throw new Error('Sorry, we couldn’t find that resource.');
      return withCategory(r);
    }),

  // ----- Saved resources (members) -----
  getSavedIds: (userId) =>
    mockRequest(
      () =>
        db
          .all('saved')
          .filter((s) => s.userId === userId)
          .map((s) => s.resourceId),
      80,
    ),
  getSaved: (userId) =>
    mockRequest(() =>
      db
        .all('saved')
        .filter((s) => s.userId === userId)
        .sort((a, b) => b.savedAt.localeCompare(a.savedAt))
        .map((s) => {
          const r = db.find('resources', s.resourceId);
          return r ? { ...withCategory(r), savedAt: s.savedAt } : null;
        })
        .filter(Boolean),
    ),
  toggleSaved: (userId, resourceId) =>
    mockRequest(() => {
      const existing = db
        .all('saved')
        .find((s) => s.userId === userId && s.resourceId === Number(resourceId));
      if (existing) {
        db.remove('saved', existing.id);
        return false;
      }
      db.insert('saved', { userId, resourceId: Number(resourceId), savedAt: todayISO() });
      return true;
    }, 120),

  // ----- Admin CRUD (kind = 'news' | 'resources') -----
  save: (kind, item, adminName) =>
    mockRequest(() => {
      const label = kind === 'news' ? 'article' : 'resource';
      if (item.id) {
        const updated = db.update(kind, item.id, item);
        logActivity(adminName, 'content', `Updated ${label}: ${updated.title}`);
        return updated;
      }
      const created = db.insert(kind, { ...item, date: todayISO() });
      logActivity(
        adminName,
        'content',
        `${created.status === 'published' ? 'Published' : 'Drafted'} ${label}: ${created.title}`,
      );
      return created;
    }),
  remove: (kind, id, adminName) =>
    mockRequest(() => {
      const item = db.find(kind, id);
      db.remove(kind, id);
      if (kind === 'resources') db.removeWhere('saved', (s) => s.resourceId === Number(id));
      logActivity(
        adminName,
        'content',
        `Deleted ${kind === 'news' ? 'article' : 'resource'}: ${item.title}`,
      );
      return true;
    }),
  addCategory: (name) => mockRequest(() => db.insert('categories', { name: name.trim() })),
  removeCategory: (id) =>
    mockRequest(() => {
      if (db.all('resources').some((r) => r.categoryId === Number(id)))
        throw new Error('Move or delete the resources in this category first.');
      db.remove('categories', id);
      return true;
    }),
};
