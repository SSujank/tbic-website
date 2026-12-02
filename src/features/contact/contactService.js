// Contact form and volunteer enquiries. Later: POST /api/v1/contact
import { db, logActivity, nowISO } from '@/lib/mockDb';
import { mockRequest } from '@/lib/mockApi';

export const contactService = {
  send: ({ name, email, phone = '', topic, message }) =>
    mockRequest(() => {
      db.insert('contact', {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        topic,
        message: message.trim(),
        date: nowISO(),
        status: 'new',
      });
      logActivity(name.trim(), 'contact', `Sent an enquiry: ${topic}`);
      return true;
    }, 500),
  getAll: () => mockRequest(() => db.all('contact').sort((a, b) => b.date.localeCompare(a.date))),
  setStatus: (id, status) => mockRequest(() => db.update('contact', id, { status })),
};
