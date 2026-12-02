import { Link } from 'react-router-dom';
import ContactForm from '@/features/contact/ContactForm/ContactForm';
import { useTitle } from '@/components/ui';
import Icon from '@/components/Icon/Icon';
import './GetInvolvedPage.css';

const WAYS = [
  {
    icon: 'users',
    title: 'Become a member',
    text: 'Free membership for people with brain injury, families and carers. Register for events and connect with others.',
    to: '/register',
    cta: 'Join for free',
  },
  {
    icon: 'heart',
    title: 'Make a donation',
    text: 'Every dollar helps run picnics, peer support and workshops. Donations over $2 are tax deductible.',
    to: '/donate',
    cta: 'Donate',
  },
  {
    icon: 'chart',
    title: 'Be part of research',
    text: 'Help shape brain injury research by sharing your experience with researchers we partner with.',
    to: '/contact?topic=General enquiry',
    cta: 'Register interest',
  },
];

export default function GetInvolvedPage() {
  useTitle('Get involved');
  return (
    <div className="page-get-involved">
      <section className="hero py-5">
        <div className="hero-circle" />
        <div className="container py-lg-4 position-relative">
          <span className="eyebrow eyebrow-dark">Get involved</span>
          <h1 className="display-6 fw-bold">
            Help us reduce isolation for people with brain injury
          </h1>
          <p className="lead mw-46">
            Volunteer, become a member, donate or take part in research — there's a way for everyone
            to help.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-3 mb-5">
            {WAYS.map((w) => (
              <div className="col-md-4" key={w.title}>
                <div className="card h-100 p-4">
                  <Icon name={w.icon} size={32} className="text-primary mb-2" />
                  <h2 className="h5">{w.title}</h2>
                  <p>{w.text}</p>
                  <Link to={w.to} className="btn btn-outline-primary align-self-start mt-auto">
                    {w.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="row g-4 g-lg-5">
            <div className="col-lg-5">
              <h2>Volunteer with us</h2>
              <p className="fs-5">
                Our volunteers are the heart of TBIC. No experience is needed — just kindness and
                reliability.
              </p>
              <ul className="check-list">
                <li>Help set up and run Picnic in the Park events</li>
                <li>Welcome new members and help them feel at home</li>
                <li>Guide people with brain injury or their loved ones to support</li>
                <li>Help behind the scenes with running the charity</li>
              </ul>
            </div>
            <div className="col-lg-7">
              <div className="card p-4">
                <h2 className="h4">Register your interest</h2>
                <p className="text-muted">
                  Tell us a little about yourself and where you're based.
                </p>
                <ContactForm defaultTopic="Volunteering" submitLabel="Send my details" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
