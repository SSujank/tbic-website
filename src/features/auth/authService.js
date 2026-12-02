// Accounts. Later: POST /api/v1/auth/login, /auth/register, /auth/forgot-password, PATCH /users/me
import { db, logActivity, notify } from '@/lib/mockDb';
import { mockRequest } from '@/lib/mockApi';
import { todayISO } from '@/lib/format';

export function publicUser(u) {
  // The password never leaves the "server"
  // eslint-disable-next-line no-unused-vars
  const { password, ...rest } = u;
  return rest;
}

const findByEmail = (email) =>
  db.all('users').find((u) => u.email.toLowerCase() === email.trim().toLowerCase());

export const authService = {
  login: (email, password) =>
    mockRequest(() => {
      const user = findByEmail(email);
      if (!user || user.password !== password) throw new Error('Email or password is incorrect.');
      if (!user.active)
        throw new Error('This account has been suspended. Please contact TBIC on 0493 110 693.');
      logActivity(user.name, 'account', 'Logged in');
      return publicUser(user);
    }),

  register: ({ name, email, password, phone = '', suburb = '' }) =>
    mockRequest(() => {
      if (findByEmail(email))
        throw new Error('An account with this email already exists. Try logging in.');
      const user = db.insert('users', {
        name: name.trim(),
        email: email.trim(),
        password,
        phone: phone.trim(),
        suburb: suburb.trim(),
        role: 'member',
        joined: todayISO(),
        active: true,
        contactPref: 'email',
        bio: '',
      });
      logActivity(user.name, 'account', 'Created an account');
      notify(
        user.id,
        'Welcome to The Brain Injury Community! Start by finding an event near you.',
        '/events',
      );
      return publicUser(user);
    }),

  // Always succeeds, so the page never reveals which emails have accounts
  requestPasswordReset: () => mockRequest(() => true, 500),

  updateProfile: (id, changes) =>
    mockRequest(() => {
      if (changes.email) {
        const other = findByEmail(changes.email);
        if (other && other.id !== id) throw new Error('Another account already uses this email.');
      }
      const user = db.update('users', id, changes);
      logActivity(user.name, 'account', 'Updated their profile');
      return publicUser(user);
    }),

  changePassword: (id, current, next) =>
    mockRequest(() => {
      const user = db.find('users', id);
      if (user.password !== current) throw new Error('Your current password is incorrect.');
      db.update('users', id, { password: next });
      notify(id, 'Your password was changed successfully.', '/dashboard/profile');
      logActivity(user.name, 'account', 'Changed their password');
      return true;
    }),
};
