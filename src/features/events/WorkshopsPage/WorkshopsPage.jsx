import { Link } from 'react-router-dom';
import { eventsService } from '@/features/events/eventsService';
import { useAsync } from '@/lib/useAsync';
import { formatLongDate, formatTimeRange, isPast } from '@/lib/format';
import { useTitle } from '@/components/ui';
import './WorkshopsPage.css';

export default function WorkshopsPage() {
  useTitle('Workshops');
  const events = useAsync(() => eventsService.getAll(), []);
  const workshops = (events.data || []).filter(
    (e) => e.type === 'Workshop' && e.status === 'published' && !isPast(e.date),
  );

  return (
    <div className="page-workshops">
      <section className="hero py-5">
        <div className="hero-circle" />
        <div className="container py-lg-4 position-relative">
          <span className="eyebrow eyebrow-dark">Service Provider Workshops</span>
          <h1 className="display-6 fw-bold">Brain Injury – Validation and Language</h1>
          <p className="lead mw-46">
            We educate health care providers and families to better understand people with a brain
            injury.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-7">
              <h2>About the workshop</h2>
              <p className="fs-5">
                Our workshop highlights the importance of validation and language when communicating
                with brain injury survivors. Many people with brain injury and their families can't
                find specialised support — staff who attend gain the knowledge to offer individual,
                personalised support.
              </p>
              <p>
                The workshop is interactive. Participants experience real-life brain injury
                challenges, draw on their own experience and leave with practical strategies they
                can use straight away.
              </p>
              <h2 className="h4 mt-4">Who it's for</h2>
              <ul className="check-list">
                <li>Support workers, nurses, allied health and disability staff</li>
                <li>Family members and carers</li>
                <li>Organisations wanting to improve their services</li>
              </ul>
            </div>
            <div className="col-lg-5">
              <div className="card p-4 shadow-sm">
                <h2 className="h5">At a glance</h2>
                <dl className="row mb-0">
                  <dt className="col-5">Length</dt>
                  <dd className="col-7">About 3 hours</dd>
                  <dt className="col-5">Group size</dt>
                  <dd className="col-7">Up to 20 people (larger groups on request)</dd>
                  <dt className="col-5">Where</dt>
                  <dd className="col-7">
                    Your workplace, a development day, or a stand-alone event
                  </dd>
                </dl>
                <hr />
                <p className="fw-semibold mb-2">Book a workshop for your team</p>
                <p className="mb-3">
                  Call <a href="tel:0493110693">0493 110 693</a> or email{' '}
                  <a href="mailto:info@tbic.org.au">info@tbic.org.au</a>
                </p>
                <Link to="/contact?topic=Workshops" className="btn btn-secondary">
                  Send an enquiry
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sand py-5">
        <div className="container">
          <h2 className="mb-4">Upcoming workshop dates</h2>
          {workshops.length === 0 ? (
            <p>
              No public workshops are scheduled right now — contact us to book one for your team.
            </p>
          ) : (
            <div className="row g-3">
              {workshops.map((w) => (
                <div className="col-md-6" key={w.id}>
                  <div className="card p-4 h-100">
                    <h3 className="h5">{w.title}</h3>
                    <p className="mb-3">
                      {formatLongDate(w.date)} · {formatTimeRange(w.start, w.end)}
                      <br />
                      {w.venue}
                    </p>
                    <Link
                      to={`/events/${w.id}`}
                      className="btn btn-outline-primary align-self-start mt-auto"
                    >
                      View &amp; register<span className="visually-hidden">: {w.title}</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
