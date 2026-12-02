import { Link } from 'react-router-dom';
import { resetMockDb } from '@/lib/mockDb';
import Icon from '@/components/Icon/Icon';
import Logo from '@/components/Logo/Logo';
import './SiteFooter.css';

export default function SiteFooter() {
  const resetDemo = () => {
    if (
      !window.confirm(
        'Reset all demo data (events, donations, messages…) back to the original sample data?',
      )
    )
      return;
    resetMockDb();
    try {
      localStorage.removeItem('tbic_user');
    } catch {
      /* ignore */
    }
    window.location.href = '/';
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer-cta">
          <div>
            <h2>You don't have to do this alone.</h2>
            <p className="mb-0">Free membership for people with brain injury, their families and carers.</p>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <Link to="/register" className="btn btn-light-pill btn-lg">
              Join the community
            </Link>
            <Link to="/contact" className="btn btn-glass btn-lg">
              Talk to us
            </Link>
          </div>
        </div>
        <div className="row g-4 g-lg-5">
          <div className="col-lg-5">
            <Link to="/" className="site-footer-brand">
              <Logo size="lg" />
              <span className="visually-hidden">The Brain Injury Community – home</span>
            </Link>
            <p>
              Established to provide a link for people with a brain injury, their loved ones, their
              support network and professionals wishing to learn how to improve their understanding
              and awareness of brain injury.
            </p>
            <div className="site-footer-social" aria-label="Social media">
              <a
                href="https://www.facebook.com/thebraininjurycommunity"
                target="_blank"
                rel="noreferrer"
              >
                Facebook<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                Instagram<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
                YouTube<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <nav className="col-sm-6 col-lg-2" aria-label="Footer">
            <h2>Explore</h2>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/about">About us</Link>
              </li>
              <li className="mb-2">
                <Link to="/events">Events</Link>
              </li>
              <li className="mb-2">
                <Link to="/workshops">Workshops</Link>
              </li>
              <li className="mb-2">
                <Link to="/resources">Resources</Link>
              </li>
              <li className="mb-2">
                <Link to="/community">Community forum</Link>
              </li>
              <li className="mb-2">
                <Link to="/research">Research</Link>
              </li>
              <li className="mb-2">
                <Link to="/donate">Donate</Link>
              </li>
            </ul>
          </nav>
          <div className="col-sm-6 col-lg-2">
            <h2>Contact</h2>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="tel:0493110693">
                  <Icon name="phone" size={16} /> 0493 110 693
                </a>
              </li>
              <li className="mb-2">
                <a href="mailto:info@tbic.org.au">
                  <Icon name="mail" size={16} /> info@tbic.org.au
                </a>
              </li>
              <li className="mb-2">PO Box 206, Elanora QLD 4221</li>
              <li className="mb-2">
                <Link to="/contact">Contact form</Link>
              </li>
            </ul>
          </div>
          <div className="col-lg-3">
            <h2>Acknowledgement of Country</h2>
            <p className="small">
              We acknowledge the Traditional Custodians of the land and sea on which we live, work
              and meet. We pay our respects to Elders past, present and emerging, and recognise
              Aboriginal and Torres Strait Islander peoples' continuing connection to Country.
            </p>
            <div className="site-footer-charity">
              <img src="/images/registered-charity.svg" alt="ACNC Registered Charity" width="72" height="72" />
              <p className="small mb-0">
                Registered charity with the Australian Charities and Not-for-profits Commission. Donations over
                $2 are tax deductible.
              </p>
            </div>
          </div>
        </div>
        <hr className="site-footer-rule" />
        <div className="d-flex flex-wrap justify-content-between gap-2 small">
          <span>
            © {new Date().getFullYear()} The Brain Injury Community Inc. All rights reserved.
          </span>
          <span className="d-flex gap-3">
            <Link to="/privacy">Privacy policy</Link>
            <button
              type="button"
              className="btn btn-link btn-sm p-0 text-white min-h-0"
              onClick={resetDemo}
            >
              Reset demo data
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
