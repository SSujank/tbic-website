// Admin user management. Later: GET/PATCH /api/v1/admin/users
import { db, logActivity } from './mockDb';
import { mockRequest } from './mockApi';
import { publicUser } from './authService';

export const usersService = {
  getAll: () => mockRequest(() => db.all('users').map(publicUser)),
  getById: (id) => mockRequest(() => publicUser(db.find('users', id))),
  setRole: (id, role, adminName) =>
    mockRequest(() => {
      const u = db.update('users', id, { role });
      logActivity(adminName, 'admin', `Changed ${u.name}'s role to ${role}`);
      return publicUser(u);
    }),
  setActive: (id, active, adminName) =>
    mockRequest(() => {
      const u = db.update('users', id, { active });
      logActivity(adminName, 'admin', `${active ? 'Reactivated' : 'Suspended'} ${u.name}`);
      return publicUser(u);
    }),
};
