import { Link } from 'react-router-dom';
import { useTitle } from '@/components/ui';
import './WhatIsBrainInjuryPage.css';

const EFFECTS = [
  { title: 'Fatigue', text: 'Feeling exhausted much more quickly, even after small tasks.' },
  {
    title: 'Memory & thinking',
    text: 'Trouble remembering new information, concentrating or planning.',
  },
  {
    title: 'Emotions & behaviour',
    text: 'Changes in mood, frustration, anxiety or feeling overwhelmed.',
  },
  {
    title: 'Communication',
    text: 'Finding words, following conversations or reading social cues.',
  },
  {
    title: 'Physical & sensory',
    text: 'Headaches, balance, movement, vision, or sensitivity to light and noise.',
  },
  { title: 'Daily life', text: 'Changes to work, study, driving, relationships and independence.' },
];

export default function WhatIsBrainInjuryPage() {
  useTitle('What is a brain injury?');
  return (
    <div className="page-what-is-brain-injury">
      <section className="hero py-5">
        <div className="hero-circle" />
        <div className="container py-lg-4 position-relative">
          <span className="eyebrow eyebrow-dark">Information</span>
          <h1 className="display-6 fw-bold">What is a brain injury?</h1>
          <p className="lead mw-46">
            A brain injury is damage to the brain that happens after birth. Every brain injury is
            different — and so is every person living with one.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-7 article-body">
              <h2>Acquired brain injury (ABI)</h2>
              <p>
                An acquired brain injury is any damage to the brain that occurs after birth. It can
                be caused by a stroke, a brain tumour, an infection, a lack of oxygen, alcohol or
                drug use, or a neurological disease.
              </p>
              <h2>Traumatic brain injury (TBI)</h2>
              <p>
                A traumatic brain injury is a type of ABI caused by a blow or force to the head —
                for example a fall, a car or bike accident, a sporting injury or an assault.
                Concussion is a mild form of TBI.
              </p>
              <h2>An invisible disability</h2>
              <p>
                Many effects of brain injury can't be seen. Someone may look well but be living with
                fatigue, memory changes or emotional difficulties. Being believed and understood
                makes a big difference — which is why validation and respectful language are at the
                heart of our work.
              </p>
            </div>
            <div className="col-lg-5">
              <div className="card p-4 border-2 border-danger-subtle">
                <h2 className="h5">Need help now?</h2>
                <p>
                  In an emergency, or if someone may have a new head injury, call{' '}
                  <strong>000</strong>.
                </p>
                <p className="mb-0">
                  For ongoing symptoms, talk to your GP or rehabilitation team. They can assess you
                  and refer you to the right services.
                </p>
              </div>
              <div className="card p-4 mt-3 section-sand border-0">
                <h2 className="h5">Talk to TBIC</h2>
                <p>We can help you find support and connect with people who understand.</p>
                <p className="mb-0">
                  <a href="tel:0493110693">0493 110 693</a>
                  <br />
                  <a href="mailto:info@tbic.org.au">info@tbic.org.au</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sand py-5">
        <div className="container">
          <h2>Common effects of brain injury</h2>
          <p className="text-muted mb-4">
            Not everyone experiences all of these, and effects can change over time.
          </p>
          <div className="row g-3">
            {EFFECTS.map((e) => (
              <div className="col-md-6 col-lg-4" key={e.title}>
                <div className="card h-100 p-4">
                  <h3 className="h5">{e.title}</h3>
                  <p className="mb-0">{e.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 mb-0">
            Find practical tips in our <Link to="/resources">resource library</Link>, or meet others
            at an <Link to="/events">upcoming event</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
