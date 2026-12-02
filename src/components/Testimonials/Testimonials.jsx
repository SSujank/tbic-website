// Quotes from workshop participants, one at a time. No auto-play, so people can read at their own pace.
import { useState } from 'react';
import './Testimonials.css';

const QUOTES = [
  'What I liked best about the workshop was learning new language and new ways to validate participants and members within the community.',
  'Thank you Angela for your time and for sharing an extremely challenging experience, which will help support staff with extra knowledge.',
  'The workshop gave our team practical strategies we started using the very next day.',
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const go = (n) => setI((n + QUOTES.length) % QUOTES.length);

  return (
    <section className="testimonials" aria-roledescription="carousel" aria-label="What workshop participants say">
      <div className="container">
        <div className="testimonials-head">
          <span className="eyebrow eyebrow-dark">In their words</span>
          <h2 className="display-title">What people say about our workshops</h2>
        </div>
        <div className="testimonial-card">
          <span className="testimonial-mark" aria-hidden="true">
            “
          </span>
          <blockquote className="testimonial-text" aria-live="polite">
            <p>{QUOTES[i]}</p>
            <footer>— Service Provider Workshop participant</footer>
          </blockquote>
        </div>
        <div className="testimonial-controls">
          <button type="button" className="testimonial-arrow" onClick={() => go(i - 1)}>
            ‹ <span className="visually-hidden">Previous quote</span>
          </button>
          {QUOTES.map((_, n) => (
            <button
              key={n}
              type="button"
              className={`testimonial-dot ${n === i ? 'active' : ''}`}
              aria-label={`Quote ${n + 1} of ${QUOTES.length}`}
              aria-current={n === i ? 'true' : undefined}
              onClick={() => setI(n)}
            />
          ))}
          <button type="button" className="testimonial-arrow" onClick={() => go(i + 1)}>
            › <span className="visually-hidden">Next quote</span>
          </button>
        </div>
      </div>
    </section>
  );
}
