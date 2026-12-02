import { Link } from 'react-router-dom';
import { eventsService } from '@/features/events/eventsService';
import { useAsync } from '@/lib/useAsync';
import { formatLongDate, formatTimeRange, isPast } from '@/lib/format';
import { useTitle } from '@/components/ui';
import PageHero from '@/components/PageHero/PageHero';
import PageSidebar from '@/components/PageSidebar/PageSidebar';
import './WorkshopsPage.css';

export default function WorkshopsPage() {
  useTitle('Workshops');
  const events = useAsync(() => eventsService.getAll(), []);
  const workshops = (events.data || []).filter((e) => e.type === 'Workshop' && e.status === 'published' && !isPast(e.date));

  return (
    <div className="page-workshops">
      <PageHero
        title="Workshops"
        lead="Brain Injury – Validation and Language: helping health care providers and families better understand people living with brain injury."
        image="/images/workshop-session.jpg"
        imageAlt="A presenter leading a workshop with sticky notes on the wall"
      />

      <div className="container pb-5">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-8 article-body workshops-body">
            <h2>Service Provider Workshops</h2>
            <p>
              We aim to educate health care providers and families to better understand people with a brain injury. The
              workshop highlights the importance of validation and language when communicating with all brain injury
              individuals.
            </p>
            <p>
              So many people who have a brain injury, and the families affected, are not provided with specialised
              support. Having taken part in this workshop, your staff will gain the knowledge to offer it.
            </p>

            <div className="row g-4 align-items-center not-prose my-2">
              <div className="col-sm-5">
                <img className="img-rounded" src="/images/training-flyer.jpg" alt="Brain Injury Training for Healthcare Professionals flyer" />
              </div>
              <div className="col-sm-7">
                <h3 className="h4">Who it's for</h3>
                <ul className="check-list mb-0">
                  <li>Support workers, nurses, allied health and disability staff</li>
                  <li>Family members and carers</li>
                  <li>Organisations wanting to improve their services</li>
                </ul>
              </div>
            </div>

            <div className="workshops-facts">
              <div>
                <strong>About 3 hours</strong>
                <span>Interactive, with breaks</span>
              </div>
              <div>
                <strong>Up to 20 people</strong>
                <span>Larger groups on request</span>
              </div>
              <div>
                <strong>Your workplace</strong>
                <span>Or a stand-alone event</span>
              </div>
            </div>

            <h2>Upcoming workshop dates</h2>
            {workshops.length === 0 ? (
              <p>No public workshops are scheduled right now — contact us to book one for your team.</p>
            ) : (
              <ul className="workshops-dates">
                {workshops.map((w) => (
                  <li key={w.id}>
                    <div>
                      <strong>{w.title}</strong>
                      <div className="text-muted">
                        {formatLongDate(w.date)} · {formatTimeRange(w.start, w.end)} · {w.venue}
                      </div>
                    </div>
                    <Link to={`/events/${w.id}`} className="btn btn-outline-primary btn-sm">
                      View &amp; register<span className="visually-hidden">: {w.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <div className="card-navy workshops-book">
              <h2 className="h3 mt-0">Book a workshop for your team</h2>
              <p>
                Call <a href="tel:0493110693">0493 110 693</a> or email <a href="mailto:info@tbic.org.au">info@tbic.org.au</a>,
                or send us an enquiry.
              </p>
              <Link to="/contact?topic=Workshops" className="btn btn-light-pill">
                Send an enquiry
              </Link>
            </div>
          </div>
          <div className="col-lg-4">
            <PageSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
