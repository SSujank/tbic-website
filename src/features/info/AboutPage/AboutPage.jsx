import { Link } from 'react-router-dom';
import { useTitle } from '@/components/ui';
import './AboutPage.css';

const VALUES = [
  {
    title: 'Respect',
    text: 'We treat every person with dignity and help them live with confidence and self-worth.',
  },
  {
    title: 'Empathy',
    text: 'We listen, support and advocate with care, because every story matters.',
  },
  {
    title: 'Possibility',
    text: 'We focus on what is possible, and celebrate progress and resilience.',
  },
  {
    title: 'Integrity',
    text: 'We act with transparency and accountability, guided by the voices of our community.',
  },
];

export default function AboutPage() {
  useTitle('About us');
  return (
    <div className="page-about">
      <section className="hero py-5">
        <div className="hero-circle" />
        <div className="container py-lg-4 position-relative">
          <span className="eyebrow eyebrow-dark">About us</span>
          <h1 className="display-6 fw-bold">The Brain Injury Community Inc.</h1>
          <p className="lead mw-46">
            Founded in 2021, we are a not-for-profit charity providing support for people impacted
            by brain injury and disability — and the families, carers and professionals around them.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-7">
              <h2>Who we are</h2>
              <p className="fs-5">
                We promote quality of life, self-determination and choice through information,
                specialist support, networking and events — and by connecting brain injury survivors
                with each other and with service providers in their local area.
              </p>
              <p>
                TBIC was founded by a brain injury survivor who listened to what other people were
                asking for: a place to be understood, to make friends, and to find the right support
                after leaving hospital. That lived experience still guides everything we do.
              </p>
              <h2 className="mt-5">Our mission: Reach, Connect, Support</h2>
              <p>
                We connect communities, offer support services, run networking events, and link
                brain injury survivors and those affected by brain injury with service providers.
              </p>
              <h2 className="mt-5">Our vision</h2>
              <p>
                To raise awareness and drive positive change for our community and wider society
                through education.
              </p>
            </div>
            <div className="col-lg-5">
              <div className="card p-4 section-sand border-0">
                <h2 className="h4">Who we support</h2>
                <ul className="check-list mb-0">
                  <li>People living with an acquired or traumatic brain injury</li>
                  <li>Family members, partners and carers</li>
                  <li>Support workers and health professionals</li>
                  <li>Organisations wanting to improve their services</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sand py-5">
        <div className="container">
          <h2 className="mb-4">Our values</h2>
          <div className="row g-3">
            {VALUES.map((v) => (
              <div className="col-md-6 col-lg-3" key={v.title}>
                <div className="card h-100 p-4">
                  <h3 className="h5">{v.title}</h3>
                  <p className="mb-0">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container text-center">
          <h2>Be part of our community</h2>
          <p className="fs-5 text-muted">
            Membership is free for people affected by brain injury and their families.
          </p>
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <Link to="/register" className="btn btn-secondary btn-lg">
              Join as a Member
            </Link>
            <Link to="/events" className="btn btn-outline-primary btn-lg">
              See upcoming events
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
