// Donations. Later the backend creates a Stripe PaymentIntent; card details never touch our code.
import { db, logActivity, notify } from '@/lib/mockDb';
import { mockRequest } from '@/lib/mockApi';
import { todayISO, formatMoney } from '@/lib/format';

export const donationsService = {
  // Simulates Stripe test mode: 4000 0000 0000 0002 is declined, other valid numbers succeed.
  pay: ({ amount, frequency, name, email, phone, inMemoryOf, cardNumber, user }) =>
    mockRequest(() => {
      if (cardNumber.replace(/\s/g, '') === '4000000000000002')
        throw new Error(
          'Your card was declined. Please check the details or try a different card.',
        );
      const donation = db.insert('donations', {
        userId: user ? user.id : null,
        name: name.trim() || 'Anonymous',
        email: email.trim(),
        phone: (phone || '').trim(),
        amount: Number(amount),
        frequency,
        inMemoryOf: (inMemoryOf || '').trim(),
        message: '',
        date: todayISO(),
        status: 'paid',
      });
      if (user)
        notify(
          user.id,
          `Thank you for your ${formatMoney(donation.amount)} donation. Your receipt has been emailed.`,
          '/dashboard/donations',
        );
      logActivity(
        donation.name,
        'donation',
        `Donated ${formatMoney(donation.amount)} (${donation.frequency})`,
      );
      return donation;
    }, 900),

  getMine: (userId) =>
    mockRequest(() =>
      db
        .all('donations')
        .filter((d) => d.userId === userId)
        .sort((a, b) => b.date.localeCompare(a.date)),
    ),

  getAll: () => mockRequest(() => db.all('donations').sort((a, b) => b.date.localeCompare(a.date))),
};
