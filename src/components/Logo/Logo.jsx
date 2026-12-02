// TBIC round logo mark. Replace the inside with the real logo image when TBIC supplies it.
import './Logo.css';

export default function Logo({ size = 'md' }) {
  return (
    <span className={`tbic-logo tbic-logo-${size}`} aria-hidden="true">
      TBIC
    </span>
  );
}
