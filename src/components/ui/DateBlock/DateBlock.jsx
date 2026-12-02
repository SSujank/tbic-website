// Dark calendar tile showing month and day.
import { formatDate } from '@/lib/format';
import './DateBlock.css';

export function DateBlock({ date }) {
  return (
    <div className="date-block" aria-hidden="true">
      <div className="date-block-month">{formatDate(date, { month: 'short' })}</div>
      <div className="date-block-day">{formatDate(date, { day: 'numeric' })}</div>
    </div>
  );
}
