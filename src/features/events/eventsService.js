// Events, registrations and waitlists. Later: /api/v1/events, /events/:id/registrations
import { db, logActivity, notify } from '@/lib/mockDb';
import { mockRequest } from '@/lib/mockApi';
import { todayISO, formatDate } from '@/lib/format';

// Places taken = each registered member plus the guests they're bringing
function withCounts(event) {
  const regs = db.all('registrations').filter((r) => r.eventId === event.id);
  const taken = regs
    .filter((r) => r.status === 'registered')
    .reduce((sum, r) => sum + 1 + (Number(r.guests) || 0), 0);
  return {
    ...event,
    taken,
    spotsLeft: Math.max(event.capacity - taken, 0),
    waitlistCount: regs.filter((r) => r.status === 'waitlisted').length,
  };
}

// When someone cancels, move people off the waitlist while there's room
function promoteWaitlist(eventId) {
  const event = db.find('events', eventId);
  const waiting = db
    .all('registrations')
    .filter((r) => r.eventId === event.id && r.status === 'waitlisted')
    .sort((a, b) => a.id - b.id);
  for (const r of waiting) {
    if (withCounts(event).spotsLeft < 1 + (Number(r.guests) || 0)) break;
    db.update('registrations', r.id, { status: 'registered' });
    notify(
      r.userId,
      `Good news! A place opened up — you're now registered for ${event.title}.`,
      '/dashboard/events',
    );
  }
}

export const eventsService = {
  getAll: () =>
    mockRequest(() =>
      db
        .all('events')
        .filter((e) => e.status !== 'draft')
        .map(withCounts)
        .sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start)),
    ),

  getUpcoming: (limit = 3) =>
    mockRequest(() =>
      db
        .all('events')
        .filter((e) => e.status === 'published' && e.date >= todayISO())
        .map(withCounts)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, limit),
    ),

  getAllAdmin: () =>
    mockRequest(() =>
      db
        .all('events')
        .map(withCounts)
        .sort((a, b) => b.date.localeCompare(a.date)),
    ),

  getById: (id) =>
    mockRequest(() => {
      const e = db.find('events', id);
      if (!e) throw new Error('Sorry, we couldn’t find that event.');
      return withCounts(e);
    }),

  // The user's registration for one event (or null)
  getMyRegistration: (eventId, userId) =>
    mockRequest(
      () =>
        (userId &&
          db
            .all('registrations')
            .find((r) => r.eventId === Number(eventId) && r.userId === userId)) ||
        null,
      80,
    ),

  // { eventId: 'registered' | 'waitlisted' } for every event the user signed up to
  getMyStatuses: (userId) =>
    mockRequest(() =>
      Object.fromEntries(
        db
          .all('registrations')
          .filter((r) => r.userId === userId)
          .map((r) => [r.eventId, r.status]),
      ),
    ),

  register: (eventId, user, { guests = 0, notes = '' } = {}) =>
    mockRequest(() => {
      const event = withCounts(db.find('events', eventId));
      if (event.status === 'cancelled') throw new Error('This event has been cancelled.');
      if (db.all('registrations').some((r) => r.eventId === event.id && r.userId === user.id))
        throw new Error('You are already registered for this event.');
      const people = 1 + Number(guests || 0);
      const status = event.spotsLeft >= people ? 'registered' : 'waitlisted';
      db.insert('registrations', {
        eventId: event.id,
        userId: user.id,
        status,
        guests: Number(guests || 0),
        notes: notes.trim(),
        registeredAt: todayISO(),
      });
      const when = formatDate(event.date, { weekday: 'long', day: 'numeric', month: 'long' });
      if (status === 'registered') {
        notify(
          user.id,
          `Your registration for ${event.title} on ${when} is confirmed.`,
          '/dashboard/events',
        );
        logActivity(user.name, 'event_registration', `Registered for ${event.title}`);
      } else {
        notify(
          user.id,
          `You're on the waitlist for ${event.title}. We'll let you know if a place opens up.`,
          '/dashboard/events',
        );
        logActivity(user.name, 'event_registration', `Joined the waitlist for ${event.title}`);
      }
      return status;
    }),

  cancelRegistration: (eventId, user) =>
    mockRequest(() => {
      const event = db.find('events', eventId);
      db.removeWhere('registrations', (r) => r.eventId === event.id && r.userId === user.id);
      logActivity(user.name, 'event_registration', `Cancelled registration for ${event.title}`);
      promoteWaitlist(event.id);
      return true;
    }),

  getMyEvents: (userId) =>
    mockRequest(() =>
      db
        .all('registrations')
        .filter((r) => r.userId === userId)
        .map((r) => {
          const e = db.find('events', r.eventId);
          return e
            ? { ...withCounts(e), myStatus: r.status, guests: r.guests, notes: r.notes }
            : null;
        })
        .filter(Boolean)
        .sort((a, b) => a.date.localeCompare(b.date)),
    ),

  // ----- Admin -----
  save: (event, adminName) =>
    mockRequest(() => {
      const data = { ...event, capacity: Number(event.capacity), cost: Number(event.cost || 0) };
      if (event.id) {
        db.update('events', event.id, data);
        logActivity(adminName, 'admin', `Updated event: ${data.title}`);
        promoteWaitlist(event.id);
        return db.find('events', event.id);
      }
      const created = db.insert('events', { ...data, status: 'published' });
      logActivity(adminName, 'admin', `Published event: ${created.title}`);
      return created;
    }),

  setStatus: (id, status, adminName) =>
    mockRequest(() => {
      const e = db.update('events', id, { status });
      if (status === 'cancelled') {
        db.all('registrations')
          .filter((r) => r.eventId === e.id)
          .forEach((r) =>
            notify(r.userId, `Sorry — ${e.title} has been cancelled.`, `/events/${e.id}`),
          );
      }
      logActivity(
        adminName,
        'admin',
        `${status === 'cancelled' ? 'Cancelled' : 'Restored'} event: ${e.title}`,
      );
      return e;
    }),

  getAttendees: (eventId) =>
    mockRequest(() => {
      const users = db.all('users');
      return db
        .all('registrations')
        .filter((r) => r.eventId === Number(eventId))
        .sort((a, b) => a.id - b.id)
        .map((r) => {
          const u = users.find((x) => x.id === r.userId) || {};
          return { ...r, name: u.name, email: u.email, phone: u.phone };
        });
    }),
};
