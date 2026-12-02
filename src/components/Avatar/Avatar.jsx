// Round badge with a person's initials (decorative — the name is always shown as text nearby).
import { initials } from '@/lib/format';
import './Avatar.css';

export default function Avatar({ name, size = 'md', className = '' }) {
  return (
    <span className={`avatar avatar-${size} ${className}`} aria-hidden="true">
      {initials(name)}
    </span>
  );
}
