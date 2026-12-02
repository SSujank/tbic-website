import { Link } from 'react-router-dom';
import { useTitle } from '@/components/ui';
import PageHero from '@/components/PageHero/PageHero';
import PageSidebar from '@/components/PageSidebar/PageSidebar';
import VolunteerForm from '@/features/contact/VolunteerForm/VolunteerForm';
import './GetInvolvedPage.css';

const WAYS = [
  { title: 'Become a member', text: 'Free for people with brain injury, families and carers.', to: '/register', cta: 'Join for free' },
  { title: 'Make a donation', text: 'Donations over $2 are tax deductible.', to: '/donate', cta: 'Donate' },
  { title: 'Be part of research', text: 'Share your experience to help shape future support.', to: '/research', cta: 'Find out more' },
];

export default function GetInvolvedPage() {
  useTitle('Get involved');
  return (
    <div className="page-get-involved">
      <PageHero
        title="Get Involved"
        lead="Volunteer, become a member, donate or take part in research — there's a way for everyone to help."
        image="/images/get-involved-team.jpg"
        imageAlt="Smiling TBIC volunteers at their expo stand"
      />

      <div className="container pb-5">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-8 article-body gi-body">
            <h2>Volunteer with us</h2>
            <p>
              Our volunteers are the heart of TBIC, and we value every one of them for helping bring our vision to
              life: easing the isolation felt by people with a brain injury. No experience is needed — just kindness
              and reliability. You could:
            </p>
            <ul className="check-list">
              <li>Help set up and run Picnic in the Park events</li>
              <li>Welcome new members and help them feel at home</li>
              <li>Guide people with brain injury, or their loved ones, to support</li>
              <li>Help behind the scenes with running the charity</li>
            </ul>

            <div className="gi-form not-prose">
              <h2 className="h3">Volunteer Expression of Interest</h2>
              <p>Fill in the form and our volunteer coordinator will contact you.</p>
              <VolunteerForm />
            </div>

            <h2>Other ways to help</h2>
            <div className="row g-3 not-prose">
              {WAYS.map((w) => (
                <div className="col-md-4" key={w.title}>
                  <div className="gi-way">
                    <h3 className="h5">{w.title}</h3>
                    <p>{w.text}</p>
                    <Link to={w.to} className="btn btn-outline-primary btn-sm mt-auto align-self-start">
                      {w.cta}
                      <span className="visually-hidden">: {w.title}</span>
                    </Link>
                  </div>
                </div>
              ))}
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
