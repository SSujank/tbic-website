import { Link } from 'react-router-dom';
import { eventsService } from '@/features/events/eventsService';
import { contentService } from '@/features/content/contentService';
import { useAsync } from '@/lib/useAsync';
import { formatDate, formatTimeRange } from '@/lib/format';
import { useAuth } from '@/features/auth/AuthContext';
import { Loading, useTitle } from '@/components/ui';
import Icon from '@/components/Icon/Icon';
import Testimonials from '@/components/Testimonials/Testimonials';
import './HomePage.css';

const PILLARS = [
  {
    n: '01',
    icon: 'users',
    title: 'Reach',
    text: 'We find and welcome people affected by brain injury — survivors, families, carers and service providers — wherever they are.',
  },
  {
    n: '02',
    icon: 'chat',
    title: 'Connect',
    text: 'Picnics in the Park, peer catch-ups and an online community, so nobody has to feel alone with a hidden disability.',
  },
  {
    n: '03',
    icon: 'heart',
    title: 'Support',
    text: 'Practical information, workshops for service providers and a friendly team to guide you to the right help.',
  },
];

const STATS = [
  { value: '700,000+', label: 'Australians live with a brain injury that limits daily life' },
  { value: '6', label: 'Picnic in the Park locations across QLD and NSW' },
  { value: 'Free', label: 'membership for people with brain injury and their families' },
  { value: '2021', label: 'the year Angela Kalantzis founded TBIC' },
];

const PROGRAMS = [
  {
    to: '/events',
    image: '/images/events-picnic.jpg',
    tag: 'Monthly',
    title: 'Picnic in the Park',
    text: 'Relaxed get-togethers with food, games and people who understand.',
  },
  {
    to: '/register',
    image: '/images/picnic-games.jpg',
    tag: 'Free',
    title: 'Membership Program',
    text: 'Register for events, message our team and save helpful resources.',
  },
  {
    to: '/workshops',
    image: '/images/workshop-session.jpg',
    tag: 'For organisations',
    title: 'Service Provider Workshops',
    text: 'Validation and language training for health and disability staff.',
  },
];

export default function HomePage() {
  useTitle('');
  const { isLoggedIn } = useAuth();
  const events = useAsync(() => eventsService.getUpcoming(3), []);
  const news = useAsync(() => contentService.getNews(), []);
  const [lead, ...rest] = (news.data || []).slice(0, 3);

  return (
    <div className="page-home">
      {/* ---------- Hero ---------- */}
      <section className="home-hero">
        <div className="container">
          <div className="home-hero-panel">
            <img className="home-hero-bg" src="/images/community-evening.jpg" alt="" />
            <div className="home-hero-content">
              <span className="eyebrow eyebrow-dark">Registered charity · Since 2021</span>
              <h1 className="home-hero-title display-title">
                Welcome to our <span>Brain Injury</span> Community
              </h1>
              <p className="home-hero-lead">
                We Reach, Connect and Support people with a brain injury, their family, friends, support systems
                and service providers — because nobody should face a hidden disability alone.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to={isLoggedIn ? '/dashboard' : '/register'} className="btn btn-light-pill btn-lg btn-arrow">
                  {isLoggedIn ? 'Go to my dashboard' : 'Join for free'}
                </Link>
                <Link to="/events" className="btn btn-glass btn-lg">
                  Find a picnic near you
                </Link>
              </div>
            </div>
            <div className="home-hero-cards" aria-hidden="true">
              <div className="home-glass">
                <Icon name="calendar" size={22} />
                <div>
                  <strong>Picnics every month</strong>
                  <span>QLD &amp; NSW</span>
                </div>
              </div>
              <div className="home-glass">
                <img src="/images/award-7news.png" alt="" />
                <div>
                  <strong>7NEWS Awards</strong>
                  <span>2026 semi-finalist</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Reach / Connect / Support ---------- */}
      <section className="section home-pillars">
        <div className="container">
          <div className="section-head text-center" data-reveal>
            <span className="eyebrow">Our mission</span>
            <h2 className="section-title">
              Reach. Connect. <em>Support.</em>
            </h2>
            <p className="section-lead">Three simple promises that guide everything we do.</p>
          </div>
          <div className="row g-4">
            {PILLARS.map((p, i) => (
              <div className="col-md-4" key={p.title} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="home-pillar">
                  <span className="home-pillar-n" aria-hidden="true">
                    {p.n}
                  </span>
                  <span className="home-pillar-icon" aria-hidden="true">
                    <Icon name={p.icon} size={26} />
                  </span>
                  <h3>{p.title}</h3>
                  <p className="mb-0">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- A place for us ---------- */}
      <section className="section home-about pt-0">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6" data-reveal>
              <div className="home-collage">
                <img className="home-collage-main" src="/images/a-place-for-us.jpg" alt="Friends chatting and laughing together around a table" />
                <img className="home-collage-small" src="/images/get-involved-team.jpg" alt="The TBIC team smiling at their stand at an expo" />
                <div className="home-collage-badge">
                  <strong>2021</strong>
                  <span>Founded by Angela Kalantzis</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6" data-reveal>
              <span className="eyebrow">About us</span>
              <h2 className="section-title">A place for us</h2>
              <p className="section-lead">
                The Brain Injury Community Inc. provides social and support links for people with a brain injury,
                their loved ones, their support network, and professionals who want to understand brain injury
                better.
              </p>
              <ul className="home-checks">
                <li>
                  <Icon name="check" size={18} /> Run by people who understand brain injury
                </li>
                <li>
                  <Icon name="check" size={18} /> Friendly events in local parks
                </li>
                <li>
                  <Icon name="check" size={18} /> Help finding the right services
                </li>
              </ul>
              <Link to="/about" className="btn btn-primary btn-lg btn-arrow">
                Our story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Impact numbers ---------- */}
      <section className="home-stats" aria-label="TBIC in numbers">
        <div className="container">
          <dl className="home-stats-grid">
            {STATS.map((s, i) => (
              <div key={s.label} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Programs ---------- */}
      <section className="section home-programs">
        <div className="container">
          <div className="section-head-row" data-reveal>
            <div className="section-head">
              <span className="eyebrow">What we do</span>
              <h2 className="section-title">Programs built around people</h2>
            </div>
            <Link to="/get-involved" className="btn btn-outline-primary btn-arrow">
              Ways to get involved
            </Link>
          </div>
          <div className="row g-4">
            {PROGRAMS.map((p, i) => (
              <div className="col-md-6 col-lg-4" key={p.title} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                <Link to={p.to} className="home-program card-hover">
                  <img src={p.image} alt="" loading="lazy" />
                  <span className="home-program-tag">{p.tag}</span>
                  <span className="home-program-body">
                    <span className="home-program-title">{p.title}</span>
                    <span className="home-program-text">{p.text}</span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Upcoming events ---------- */}
      <section className="section home-events">
        <div className="container">
          <div className="section-head-row" data-reveal>
            <div className="section-head">
              <span className="eyebrow">Upcoming events</span>
              <h2 className="section-title">Come and say hello</h2>
            </div>
            <Link to="/events" className="btn btn-primary btn-arrow">
              View all events
            </Link>
          </div>
          {events.loading && <Loading />}
          <div className="row g-4">
            {(events.data || []).map((e, i) => (
              <div className="col-md-6 col-lg-4" key={e.id} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                <article className="card h-100 card-hover home-event">
                  <div className="home-event-img">
                    <img src={e.image} alt="" loading="lazy" />
                  </div>
                  <div className="card-body p-4 d-flex gap-3">
                    <span className="home-event-date" aria-hidden="true">
                      <span>{formatDate(e.date, { month: 'short' })}</span>
                      <strong>{formatDate(e.date, { day: 'numeric' })}</strong>
                    </span>
                    <div>
                      <h3 className="h5 mb-1">
                        <Link to={`/events/${e.id}`} className="stretched-link home-card-link">
                          {e.title}
                        </Link>
                      </h3>
                      <p className="small text-muted mb-0">
                        <span className="visually-hidden">
                          {formatDate(e.date, { weekday: 'long', day: 'numeric', month: 'long' })},{' '}
                        </span>
                        {formatTimeRange(e.start, e.end)} · {e.venue}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Donate / Volunteer ---------- */}
      <section className="section home-cta pt-0">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6" data-reveal>
              <div className="home-cta-card">
                <img src="/images/picnic-day.jpg" alt="" loading="lazy" />
                <div className="home-cta-body">
                  <span className="eyebrow eyebrow-dark">Donate</span>
                  <h2>Every gift helps someone feel less alone</h2>
                  <p>Large or small, your donation funds picnics, peer support and workshops. Gifts over $2 are tax deductible.</p>
                  <Link to="/donate" className="btn btn-light-pill btn-lg btn-arrow">
                    Donate today
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6" data-reveal style={{ transitionDelay: '90ms' }}>
              <div className="home-cta-card home-cta-card-navy">
                <img src="/images/grouped-hands.jpg" alt="" loading="lazy" />
                <div className="home-cta-body">
                  <span className="eyebrow eyebrow-dark">Volunteer</span>
                  <h2>Lend a hand, share a smile</h2>
                  <p>Help at events, behind the scenes, or simply spend time with someone and their loved ones.</p>
                  <Link to="/get-involved" className="btn btn-light-pill btn-lg btn-arrow">
                    Get involved
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Latest news ---------- */}
      <section className="section home-news">
        <div className="container">
          <div className="section-head-row" data-reveal>
            <div className="section-head">
              <span className="eyebrow">Latest news</span>
              <h2 className="section-title">What's happening</h2>
            </div>
            <Link to="/news" className="btn btn-outline-primary btn-arrow">
              All news
            </Link>
          </div>
          {lead && (
            <div className="row g-4">
              <div className="col-lg-7" data-reveal>
                <article className="home-news-lead card-hover">
                  <img src={lead.image} alt="" loading="lazy" />
                  <div className="home-news-lead-body">
                    <span className="home-news-meta">
                      {lead.category} · {formatDate(lead.date)}
                    </span>
                    <h3>
                      <Link to={`/news/${lead.id}`} className="stretched-link">
                        {lead.title}
                      </Link>
                    </h3>
                    <p className="mb-0">{lead.summary}</p>
                  </div>
                </article>
              </div>
              <div className="col-lg-5 d-grid gap-4">
                {rest.map((n, i) => (
                  <article className="home-news-item card-hover" key={n.id} data-reveal style={{ transitionDelay: `${(i + 1) * 90}ms` }}>
                    <img src={n.image} alt="" loading="lazy" />
                    <div>
                      <span className="home-news-meta home-news-meta-dark">
                        {n.category} · {formatDate(n.date)}
                      </span>
                      <h3 className="h5 mb-1">
                        <Link to={`/news/${n.id}`} className="stretched-link home-card-link">
                          {n.title}
                        </Link>
                      </h3>
                      <p className="small text-muted mb-0">{n.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <Testimonials />

      {/* ---------- Recognition ---------- */}
      <section className="home-trust" aria-label="Recognition">
        <div className="container">
          <div className="home-trust-inner">
            <img src="/images/award-7news.png" alt="2026 7NEWS Community Achievement Awards semi-finalist" />
            <p className="mb-0">
              <strong>Proud 2026 semi-finalist</strong> in the 7NEWS Community Achievement Awards — thank you to every
              member, volunteer and supporter.
            </p>
            <span className="home-trust-charity">
              <img src="/images/registered-charity.svg" alt="ACNC Registered Charity" />
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
