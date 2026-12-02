import { Link } from 'react-router-dom';
import { eventsService } from '@/features/events/eventsService';
import { contentService } from '@/features/content/contentService';
import { useAsync } from '@/lib/useAsync';
import { formatDate, formatTimeRange } from '@/lib/format';
import { useAuth } from '@/features/auth/AuthContext';
import { Loading, useTitle } from '@/components/ui';
import Testimonials from '@/components/Testimonials/Testimonials';
import './HomePage.css';

export default function HomePage() {
  useTitle('');
  const { isLoggedIn } = useAuth();
  const events = useAsync(() => eventsService.getUpcoming(3), []);
  const news = useAsync(() => contentService.getNews(), []);

  return (
    <div className="page-home">
      {/* ---------- Welcome ---------- */}
      <section className="home-hero">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <h1 className="home-hero-title">Welcome to our Brain Injury Community</h1>
              <p className="home-hero-lead">
                Welcome! We're so glad you're here. Along with a team of friends and family, we are building The Brain
                Injury Community Inc. to <strong>Reach, Connect and Support</strong> people with a brain injury, their
                family, friends, support systems and service providers.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to={isLoggedIn ? '/dashboard' : '/register'} className="btn btn-primary btn-lg">
                  {isLoggedIn ? 'Go to my dashboard' : 'Join as a member'}
                </Link>
                <Link to="/events" className="btn btn-outline-primary btn-lg">
                  Upcoming events
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <img
                className="img-dome"
                src="/images/picnic-day.jpg"
                alt="TBIC members enjoying a sunny Picnic in the Park by the water"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- A place for us / Membership / Workshops ---------- */}
      <section className="section-aqua home-features">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center home-feature">
            <div className="col-lg-6">
              <img className="img-rounded home-feature-img" src="/images/expo-team.jpg" alt="Two TBIC team members smiling at the TBIC stand at an expo" />
            </div>
            <div className="col-lg-6">
              <h2 className="home-feature-title">A place for us</h2>
              <p>
                <strong>The Brain Injury Community Inc.</strong> has been established to provide social and support
                links for people with a brain injury, their loved ones, their support network and professionals wishing
                to learn how to improve their understanding and awareness of brain injuries. We help people navigate
                their path to a better understanding of brain injury and find the support they need.
              </p>
              <Link to="/about" className="btn btn-primary btn-lg">
                About us
              </Link>
            </div>
          </div>

          <div className="row g-4 g-lg-5 align-items-center home-feature">
            <div className="col-lg-6 order-lg-2">
              <img className="img-rounded home-feature-img" src="/images/picnic-games.jpg" alt="Members playing games and chatting at a community picnic" />
            </div>
            <div className="col-lg-6 order-lg-1">
              <h2 className="home-feature-title">Membership Program</h2>
              <p>
                If you or your family have been directly involved with someone with a brain injury, or your
                organisation would like to be involved in our awareness and education programs, we would love to have
                you on board! Membership is free and gives you:
              </p>
              <ul className="check-list">
                <li>Event registration in a few clicks, with reminders</li>
                <li>Private messages with other members and our team</li>
                <li>Saved resources and a community forum</li>
              </ul>
              <Link to={isLoggedIn ? '/dashboard' : '/register'} className="btn btn-primary btn-lg">
                {isLoggedIn ? 'Open my dashboard' : 'Become a member'}
              </Link>
            </div>
          </div>

          <div className="row g-4 g-lg-5 align-items-center home-feature">
            <div className="col-lg-6">
              <img className="img-rounded home-feature-img home-feature-flyer" src="/images/training-flyer.jpg" alt="Brain Injury Training for Healthcare Professionals, with a friendly cartoon brain" />
            </div>
            <div className="col-lg-6">
              <h2 className="home-feature-title">Service Provider Workshops</h2>
              <p>
                We educate health care providers and families to better understand people with a brain injury. The
                workshop highlights the importance of validation and language when communicating with all people
                living with brain injury.
              </p>
              <p>
                Many people with a brain injury, and their families, aren't offered specialised support. After this
                workshop, your staff will have the knowledge to provide it.
              </p>
              <Link to="/workshops" className="btn btn-primary btn-lg">
                Our workshops
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Donate / Volunteer ---------- */}
      <section className="home-cta">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card-teal home-cta-card">
                <h2>Donate</h2>
                <p>
                  Your contribution, whether large or small, makes a real difference to people impacted by a brain
                  injury. <strong>All donations over $2 are tax deductible.</strong>
                </p>
                <p>Please donate today — your generosity will help us change lives.</p>
                <Link to="/donate" className="btn btn-light-pill btn-lg mt-auto align-self-start">
                  Donate today
                </Link>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card-navy home-cta-card">
                <h2>Volunteer</h2>
                <p>
                  We value every volunteer who helps bring our vision to life: easing the isolation felt by people with
                  a brain injury. You might help run the charity, help at events, or simply spend time with someone and
                  their loved ones.
                </p>
                <Link to="/get-involved" className="btn btn-light-pill btn-lg mt-auto align-self-start">
                  Get involved today
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Upcoming events ---------- */}
      <section className="section-aqua home-list">
        <div className="container">
          <h2 className="home-list-title">Upcoming Events</h2>
          {events.loading && <Loading />}
          <div className="row g-4">
            {(events.data || []).map((e) => (
              <div className="col-md-6 col-lg-4" key={e.id}>
                <article className="card h-100 border-0 card-hover">
                  <div className="card-photo">
                    <img src={e.image} alt="" loading="lazy" />
                    <span className="home-date-pill" aria-hidden="true">
                      <strong>{formatDate(e.date, { day: 'numeric' })}</strong>
                      {formatDate(e.date, { month: 'short' })}
                    </span>
                  </div>
                  <div className="card-body p-4 d-flex flex-column">
                    <h3 className="h4 home-card-title">
                      <Link to={`/events/${e.id}`} className="stretched-link">
                        {e.title}
                      </Link>
                    </h3>
                    <p className="fw-bold mb-2">
                      {formatDate(e.date, { weekday: 'long', day: 'numeric', month: 'long' })} @ {formatTimeRange(e.start, e.end)}
                    </p>
                    <p className="text-muted mb-0">{e.description.split('\n')[0].slice(0, 120)}…</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/events" className="btn btn-primary btn-lg px-5">
              View all events
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Latest news ---------- */}
      <section className="home-list">
        <div className="container">
          <h2 className="home-list-title">Latest News</h2>
          <div className="row g-4">
            {(news.data || []).slice(0, 3).map((n) => (
              <div className="col-md-6 col-lg-4" key={n.id}>
                <article className="card h-100 card-hover">
                  <div className="card-photo">
                    <img src={n.image} alt="" loading="lazy" />
                    <span className="photo-tag">{n.category}</span>
                  </div>
                  <div className="card-body p-4">
                    <h3 className="h4 home-card-title">
                      <Link to={`/news/${n.id}`} className="stretched-link">
                        {n.title}
                      </Link>
                    </h3>
                    <p className="small text-muted mb-2">{formatDate(n.date)}</p>
                    <p className="mb-0">{n.summary}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/news" className="btn btn-primary btn-lg px-5">
              View all latest news
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <Testimonials />

      {/* ---------- Recognition ---------- */}
      <section className="home-award">
        <div className="container">
          <div className="home-award-inner">
            <img src="/images/award-7news.png" alt="2026 7NEWS Community Achievement Awards semi-finalist badge" />
            <div>
              <h2 className="h3">Proud 2026 semi-finalist</h2>
              <p className="mb-0">
                The Brain Injury Community has been named a semi-finalist in the 7NEWS Community Achievement Awards.
                Thank you to every member, volunteer and supporter who made it possible.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
