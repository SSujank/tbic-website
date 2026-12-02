import { useSearchParams } from 'react-router-dom';
import ContactForm from '@/features/contact/ContactForm/ContactForm';
import Icon from '@/components/Icon/Icon';
import { useTitle } from '@/components/ui';
import PageHero from '@/components/PageHero/PageHero';
import './ContactPage.css';

export default function ContactPage() {
  useTitle('Contact us');
  const [params] = useSearchParams();
  return (
    <div className="page-contact">
      <PageHero
        title="Contact Us"
        lead="We're a small team — we reply to every message within 2 business days."
        image="/images/staff-welcome.jpg"
        imageAlt="A smiling TBIC team member"
      />
      <div className="container pb-5">
      <div className="row g-4 g-lg-5">
        <div className="col-lg-7">
          <div className="card p-4">
            <ContactForm defaultTopic={params.get('topic') || 'General enquiry'} />
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card p-4 section-sand border-0">
            <h2 className="h5">Other ways to reach us</h2>
            <ul className="list-unstyled d-grid gap-3 mb-0">
              <li className="d-flex gap-3">
                <Icon name="phone" className="text-primary mt-1" />
                <a href="tel:0493110693">0493 110 693</a>
              </li>
              <li className="d-flex gap-3">
                <Icon name="mail" className="text-primary mt-1" />
                <a href="mailto:info@tbic.org.au">info@tbic.org.au</a>
              </li>
              <li className="d-flex gap-3">
                <Icon name="pin" className="text-primary mt-1" />
                <span>PO Box 206, Elanora QLD 4221</span>
              </li>
            </ul>
          </div>
          <p className="mt-3 small text-muted">
            If you or someone else is in danger or needs urgent medical help, call 000.
          </p>
        </div>
      </div>
      </div>
    </div>
  );
}
