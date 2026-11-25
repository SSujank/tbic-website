import { Link } from 'react-router-dom';
import { eventsService } from '../../services/eventsService';
import { contentService } from '../../services/contentService';
import { useAsync } from '../../services/useAsync';
import { formatDate, formatTimeRange } from '../../services/format';
import { useAuth } from '../../context/AuthContext';
import { DateBlock, Loading, useTitle } from '../../components/ui';
import Icon from '../../components/Icon';

export default function HomePage() {
  useTitle('');
  const { isLoggedIn } = useAuth();
  const events = useAsync(() => eventsService.getUpcoming(3), []);
  const news = useAsync(() => contentService.getNews(), []);

  return (
    <>
      {/* Hero */}
      <section className="hero py-5">
        <div className="hero-circle" />
        <div className="container py-lg-5 position-relative">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <span className="eyebrow eyebrow-dark">A community-led non-profit</span>
              <h1 className="display-5 fw-bold">Welcome to our Brain Injury Community</h1>
              <p className="lead my-4">
                We help people with a brain injury, their family, friends, support systems and
                service providers to Reach, Connect and Support one another — now with a secure
                member portal to make it easier to stay involved.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link
                  to={isLoggedIn ? '/dashboard' : '/register'}
                  className="btn btn-secondary btn-lg"
                >
                  {isLoggedIn ? 'Go to my dashboard' : 'Join as a Member'}
                </Link>
                <Link to="/about" className="btn btn-outline-light btn-lg">
                  About Us
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className="rounded-4 p-4 p-md-5"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.25)',
                }}
              >
                <h2 className="h4 mb-3">What we do</h2>
                <ul className="check-list mb-0">
                  <li>Picnic in the Park events across QLD and northern NSW</li>
                  <li>Peer support and online catch-ups</li>
                  <li>Workshops for service providers and families</li>
                  <li>Helpful resources about living with brain injury</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A place for us + Workshops */}
      <section className="py-5">
        <div className="container py-lg-4">
          <div className="row g-4 g-lg-5 align-items-center mb-5">
            <div className="col-lg-6">
              <h2>A place for us</h2>
              <p className="fs-5">
                The Brain Injury Community Inc. has been established to provide social and support
                links for people with a brain injury, their loved ones, their support network and
                professionals wishing to learn how to improve their understanding and awareness of
                brain injuries.
              </p>
              <Link to="/about" className="fw-bold d-inline-flex align-items-center gap-1">
                About Us <Icon name="arrow" size={18} />
              </Link>
            </div>
            <div className="col-lg-6">
              <div
                className="photo-placeholder"
                role="img"
                aria-label="Photo placeholder: members at a community picnic"
              >
                Photo · members at a community picnic
              </div>
            </div>
          </div>
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6 order-lg-2">
              <h2>Service Provider Workshops</h2>
              <p className="fs-5">
                We educate health care providers and families to better understand people with a
                brain injury, with an emphasis on validation and language when communicating with
                all brain injury individuals.
              </p>
              <Link to="/workshops" className="fw-bold d-inline-flex align-items-center gap-1">
                Our Workshops <Icon name="arrow" size={18} />
              </Link>
            </div>
            <div className="col-lg-6 order-lg-1">
              <div
                className="photo-placeholder"
                role="img"
                aria-label="Photo placeholder: workshop for service providers"
              >
                Photo · workshop for service providers
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Member portal */}
      <section className="section-sand py-5">
        <div className="container py-lg-3">
          <div className="panel-dark p-4 p-md-5">
            <div className="row g-4 align-items-center">
              <div className="col-lg-7">
                <span className="eyebrow eyebrow-dark">New · Member Portal</span>
                <h2>Everything for members, in one secure place</h2>
                <p className="fs-5">
                  Register once and manage your involvement with TBIC online — built with
                  accessibility and simplicity front of mind.
                </p>
                <ul className="check-list">
                  <li>Register for events in a few clicks</li>
                  <li>Message other members and get event reminders</li>
                  <li>Save resources and articles to read later</li>
                  <li>Update your profile and privacy preferences anytime</li>
                </ul>
                <Link
                  to={isLoggedIn ? '/dashboard' : '/register'}
                  className="btn btn-secondary btn-lg"
                >
                  {isLoggedIn ? 'Open my dashboard' : 'Create your free account'}
                </Link>
              </div>
              <div className="col-lg-5">
                <div
                  className="rounded-4 p-4"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <span className="avatar" aria-hidden="true">
                      SM
                    </span>
                    <div>
                      <div className="fw-bold">Welcome back, Sam</div>
                      <div className="small opacity-75">Member dashboard preview</div>
                    </div>
                  </div>
                  <div className="bg-white text-dark rounded-3 p-3 mb-2 d-flex justify-content-between align-items-center">
                    <span>Wynnum Picnic in the Park</span>
                    <span className="status-badge registered">Registered</span>
                  </div>
                  <div className="bg-white text-dark rounded-3 p-3 d-flex justify-content-between align-items-center">
                    <span>Validation &amp; Language Workshop</span>
                    <span className="status-badge waitlisted">Waitlisted</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="py-5">
        <div className="container py-lg-3">
          <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
            <div>
              <h2 className="mb-1">Upcoming Events</h2>
              <p className="text-muted mb-0">
                Join a picnic, workshop or member event near you — register securely online.
              </p>
            </div>
            <Link to="/events" className="btn btn-outline-primary">
              View all events
            </Link>
          </div>
          {events.loading && <Loading />}
          <div className="row g-3">
            {(events.data || []).map((e) => (
              <div className="col-md-4" key={e.id}>
                <article className="card h-100 card-hover">
                  <div className="card-body p-4 d-flex flex-column">
                    <DateBlock date={e.date} />
                    <h3 className="h5 mt-3 mb-1">{e.title}</h3>
                    <p className="text-muted mb-3">
                      <span className="visually-hidden">
                        {formatDate(e.date, { weekday: 'long', day: 'numeric', month: 'long' })}
                        ,{' '}
                      </span>
                      {formatTimeRange(e.start, e.end)} · {e.venue}
                    </p>
                    <Link
                      to={`/events/${e.id}`}
                      className="btn btn-outline-primary mt-auto align-self-start"
                    >
                      View &amp; Register<span className="visually-hidden">: {e.title}</span>
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donate + Volunteer */}
      <section className="section-sand py-5">
        <div className="container py-lg-3">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card h-100 p-4 p-md-5">
                <Icon name="heart" size={36} className="text-secondary mb-3" />
                <h2>Donate</h2>
                <p className="fs-5">
                  Donations of any size are welcome and make a real difference to people living with
                  brain injury. All donations over $2 are tax deductible.
                </p>
                <Link to="/donate" className="btn btn-secondary btn-lg align-self-start">
                  Donate today
                </Link>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card h-100 p-4 p-md-5">
                <Icon name="users" size={36} className="text-primary mb-3" />
                <h2>Volunteer</h2>
                <p className="fs-5">
                  Our volunteers help run events, welcome new members and reduce isolation for
                  people with brain injury. We'd love to have you on the team.
                </p>
                <Link to="/get-involved" className="btn btn-primary btn-lg align-self-start">
                  Get involved today
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest news */}
      <section className="py-5">
        <div className="container py-lg-3">
          <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
            <h2 className="mb-0">Latest News</h2>
            <Link to="/news" className="btn btn-outline-primary">
              View all news
            </Link>
          </div>
          <div className="row g-3">
            {(news.data || []).slice(0, 3).map((n) => (
              <div className="col-md-4" key={n.id}>
                <article className="card h-100 card-hover">
                  <div className="card-body p-4">
                    <div className="small text-muted mb-2">
                      {n.category} · {formatDate(n.date)}
                    </div>
                    <h3 className="h5">
                      <Link
                        to={`/news/${n.id}`}
                        className="text-dark stretched-link text-decoration-none"
                      >
                        {n.title}
                      </Link>
                    </h3>
                    <p className="mb-0 text-muted">{n.summary}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
