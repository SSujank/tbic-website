// Community forum. Later: /api/v1/forum/posts, /comments
import { db, logActivity, notify, nowISO } from '@/lib/mockDb';
import { mockRequest } from '@/lib/mockApi';

export const FORUM_CATEGORIES = [
  'Your stories',
  'Living with brain injury',
  'Carers & family',
  'Events & meet-ups',
  'General',
];

const author = (userId) => {
  const u = db.find('users', userId);
  return u ? { id: u.id, name: u.name } : { id: 0, name: 'Former member' };
};

export const forumService = {
  getPosts: ({ includeHidden = false } = {}) =>
    mockRequest(() => {
      const comments = db.all('comments');
      return db
        .all('posts')
        .filter((p) => includeHidden || !p.hidden)
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((p) => ({
          ...p,
          author: author(p.userId),
          commentCount: comments.filter((c) => c.postId === p.id && !c.hidden).length,
        }));
    }),

  getPost: (id) =>
    mockRequest(() => {
      const p = db.find('posts', id);
      if (!p || p.hidden) throw new Error('This post is no longer available.');
      const comments = db
        .all('comments')
        .filter((c) => c.postId === p.id && !c.hidden)
        .sort((a, b) => a.date.localeCompare(b.date))
        .map((c) => ({ ...c, author: author(c.userId) }));
      return { ...p, author: author(p.userId), comments };
    }),

  createPost: (user, { title, category, body }) =>
    mockRequest(() => {
      const p = db.insert('posts', {
        userId: user.id,
        title: title.trim(),
        category,
        body: body.trim(),
        date: nowISO(),
        hidden: false,
        flagged: false,
      });
      logActivity(user.name, 'forum', `Posted in the forum: ${p.title}`);
      return p;
    }),

  addComment: (user, postId, body) =>
    mockRequest(() => {
      const post = db.find('posts', postId);
      const c = db.insert('comments', {
        postId: post.id,
        userId: user.id,
        body: body.trim(),
        date: nowISO(),
        hidden: false,
      });
      if (post.userId !== user.id)
        notify(
          post.userId,
          `${user.name} replied to your post "${post.title}".`,
          `/community/${post.id}`,
        );
      return c;
    }),

  flagPost: (postId) => mockRequest(() => db.update('posts', postId, { flagged: true })),

  // ----- Moderation -----
  setHidden: (postId, hidden, adminName) =>
    mockRequest(() => {
      const p = db.update('posts', postId, { hidden, flagged: false });
      logActivity(adminName, 'admin', `${hidden ? 'Hid' : 'Restored'} forum post: ${p.title}`);
      return p;
    }),
  clearFlag: (postId, adminName) =>
    mockRequest(() => {
      const p = db.update('posts', postId, { flagged: false });
      logActivity(adminName, 'admin', `Reviewed forum post: ${p.title}`);
      return p;
    }),
  deletePost: (postId, adminName) =>
    mockRequest(() => {
      const p = db.find('posts', postId);
      db.remove('posts', postId);
      db.removeWhere('comments', (c) => c.postId === Number(postId));
      logActivity(adminName, 'admin', `Removed forum post: ${p.title}`);
      return true;
    }),
};
