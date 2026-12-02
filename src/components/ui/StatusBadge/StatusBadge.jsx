// Coloured status label (always shows the word too, so it never relies on colour alone).
import './StatusBadge.css';

export function StatusBadge({ status, children }) {
  return (
    <span className={`status-badge ${status}`}>
      {children || status[0].toUpperCase() + status.slice(1)}
    </span>
  );
}
