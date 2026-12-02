// Fake database for the frontend phase.
// Starts from the JSON files in src/mocks and keeps changes in the browser (localStorage),
// so registrations, donations, messages etc. survive a refresh.
// To go back to the original sample data, use "Reset demo data" in the footer
// (or run resetMockDb() in the browser console).
import users from '@/mocks/users.json';
import events from '@/mocks/events.json';
import registrations from '@/mocks/registrations.json';
import donations from '@/mocks/donations.json';
import activity from '@/mocks/activity.json';
import categories from '@/mocks/categories.json';
import resources from '@/mocks/resources.json';
import saved from '@/mocks/saved.json';
import news from '@/mocks/news.json';
import messages from '@/mocks/messages.json';
import posts from '@/mocks/posts.json';
import comments from '@/mocks/comments.json';
import notifications from '@/mocks/notifications.json';
import contact from '@/mocks/contact.json';

const SEED = {
  users,
  events,
  registrations,
  donations,
  activity,
  categories,
  resources,
  saved,
  news,
  messages,
  posts,
  comments,
  notifications,
  contact,
};
const PREFIX = 'tbic_db_';
// Bump this when the sample data changes, so browsers drop their old saved copy.
const DATA_VERSION = '5';
try {
  if (localStorage.getItem(PREFIX + 'version') !== DATA_VERSION) {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => localStorage.removeItem(k));
    localStorage.setItem(PREFIX + 'version', DATA_VERSION);
  }
} catch {
  /* storage unavailable */
}

// Sample data stores dates as "@<days from today>" or "@<days> HH:MM" so it never goes stale.
function resolveDate(value) {
  const m = /^@(-?\d+)(?: (\d\d):(\d\d))?$/.exec(value);
  if (!m) return value;
  const d = new Date();
  d.setDate(d.getDate() + Number(m[1]));
  const ymd = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return m[2] ? `${ymd}T${m[2]}:${m[3]}:00` : ymd;
}

function resolveRow(row) {
  const out = {};
  for (const [k, v] of Object.entries(row)) out[k] = typeof v === 'string' ? resolveDate(v) : v;
  return out;
}

function read(table) {
  try {
    const stored = localStorage.getItem(PREFIX + table);
    if (stored) return JSON.parse(stored);
  } catch {
    /* storage unavailable: use seed data */
  }
  const rows = SEED[table].map(resolveRow);
  write(table, rows);
  return rows;
}

function write(table, rows) {
  try {
    localStorage.setItem(PREFIX + table, JSON.stringify(rows));
  } catch {
    /* ignore */
  }
}

export const db = {
  all: (table) => read(table),
  find: (table, id) => read(table).find((r) => r.id === Number(id)) || null,
  insert(table, row) {
    const rows = read(table);
    const id = rows.reduce((max, r) => Math.max(max, r.id), 0) + 1;
    const created = { ...row, id };
    write(table, [...rows, created]);
    return created;
  },
  update(table, id, changes) {
    let updated = null;
    const rows = read(table).map((r) => {
      if (r.id !== Number(id)) return r;
      updated = { ...r, ...changes };
      return updated;
    });
    write(table, rows);
    return updated;
  },
  remove(table, id) {
    write(
      table,
      read(table).filter((r) => r.id !== Number(id)),
    );
  },
  removeWhere(table, test) {
    write(
      table,
      read(table).filter((r) => !test(r)),
    );
  },
};

export const nowISO = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:00`;
};

export function logActivity(user, action, detail) {
  db.insert('activity', { date: nowISO(), user, action, detail });
}

export function notify(userId, text, link = '/dashboard') {
  db.insert('notifications', { userId, text, date: nowISO(), read: false, link });
}

export function resetMockDb() {
  Object.keys(SEED).forEach((t) => {
    try {
      localStorage.removeItem(PREFIX + t);
    } catch {
      /* ignore */
    }
  });
}

if (typeof window !== 'undefined') window.resetMockDb = resetMockDb;
