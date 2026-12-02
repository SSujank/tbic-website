// Lets people make all text bigger. The choice is remembered on this device.
import { useEffect, useState } from 'react';
import './TextSizeControl.css';

const SIZES = [
  { key: 'normal', label: 'A', name: 'Normal text size' },
  { key: 'large', label: 'A+', name: 'Large text size' },
  { key: 'larger', label: 'A++', name: 'Largest text size' },
];

function load() {
  try {
    return localStorage.getItem('tbic_text_size') || 'normal';
  } catch {
    return 'normal';
  }
}

export default function TextSizeControl() {
  const [size, setSize] = useState(load);

  useEffect(() => {
    document.documentElement.dataset.textSize = size;
    try {
      localStorage.setItem('tbic_text_size', size);
    } catch {
      /* ignore */
    }
  }, [size]);

  return (
    <div className="text-size-control" role="group" aria-label="Text size">
      <span className="me-1 d-none d-sm-inline">Text size</span>
      {SIZES.map((s) => (
        <button
          key={s.key}
          type="button"
          className="size-btn"
          aria-pressed={size === s.key}
          aria-label={s.name}
          onClick={() => setSize(s.key)}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
