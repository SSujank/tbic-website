// Numbers for the admin overview, reports and activity log. Later: /api/v1/admin/reports
import { db } from '@/lib/mockDb';
import { mockRequest } from '@/lib/mockApi';
import { todayISO } from '@/lib/format';

function lastMonths(n) {
  const out = [];
  const d = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const m = new Date(d.getFullYear(), d.getMonth() - i, 1);
    out.push({
      key: `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, '0')}`,
      label: m.toLocaleDateString('en-AU', { month: 'short' }),
    });
  }
  return out;
}

export const reportsService = {
  getOverview: () =>
    mockRequest(() => {
      const today = todayISO();
      const month = today.slice(0, 7);
      const users = db.all('users').filter((u) => u.role === 'member');
      const events = db.all('events');
      const regs = db.all('registrations');
      const donations = db.all('donations');
      const months = lastMonths(6);
      return {
        activeMembers: users.filter((u) => u.active).length,
        newMembersThisMonth: users.filter((u) => u.joined.startsWith(month)).length,
        upcomingEvents: events.filter((e) => e.status === 'published' && e.date >= today).length,
        upcomingRegistrations: regs.filter((r) => {
          const e = events.find((x) => x.id === r.eventId);
          return e && e.date >= today && r.status === 'registered';
        }).length,
        waitlisted: regs.filter((r) => r.status === 'waitlisted').length,
        donationsThisMonth: donations
          .filter((x) => x.date.startsWith(month))
          .reduce((s, x) => s + x.amount, 0),
        openMessages: db.all('contact').filter((c) => c.status === 'new').length,
        flaggedPosts: db.all('posts').filter((p) => p.flagged && !p.hidden).length,
        donationMonths: months.map((m) => ({
          ...m,
          total: donations
            .filter((x) => x.date.startsWith(m.key))
            .reduce((s, x) => s + x.amount, 0),
        })),
        memberMonths: months.map((m) => ({
          ...m,
          total: users.filter((u) => u.joined.startsWith(m.key)).length,
        })),
      };
    }),

  getActivity: () =>
    mockRequest(() => db.all('activity').sort((a, b) => b.date.localeCompare(a.date))),
};
