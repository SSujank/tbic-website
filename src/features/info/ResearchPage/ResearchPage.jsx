import { Link } from 'react-router-dom';
import { useTitle } from '@/components/ui';
import PageHero from '@/components/PageHero/PageHero';
import PageSidebar from '@/components/PageSidebar/PageSidebar';
import './ResearchPage.css';

export default function ResearchPage() {
  useTitle('Be a part of the research of Brain Injury');
  return (
    <div className="page-research">
      <PageHero
        title="Be a part of the research of Brain Injury"
        lead="Your experience can help researchers understand brain injury better — and improve support for everyone who comes after you."
        image="/images/community-ride.jpg"
        imageAlt="TBIC members gathered with bikes beside a TBIC banner"
        crumbs={[]}
      />

      <div className="container pb-5">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-8 article-body research-body">
            <h2>Why research matters</h2>
            <p>
              Much of what we know about life after brain injury comes from people who were willing to share their
              stories. TBIC partners with universities and health organisations so that the voices of survivors,
              families and carers shape the questions researchers ask.
            </p>

            <h2>Who can take part</h2>
            <ul className="check-list">
              <li>People living with an acquired brain injury</li>
              <li>Family members, partners and carers</li>
              <li>Support workers and health professionals</li>
            </ul>

            <h2>What's involved</h2>
            <div className="research-steps not-prose">
              <div>
                <span aria-hidden="true">1</span>
                <h3 className="h5">Register your interest</h3>
                <p>Send us a short enquiry. There's no obligation to take part.</p>
              </div>
              <div>
                <span aria-hidden="true">2</span>
                <h3 className="h5">We match you to studies</h3>
                <p>When a study fits you, we send plain-English information about it.</p>
              </div>
              <div>
                <span aria-hidden="true">3</span>
                <h3 className="h5">You choose</h3>
                <p>Surveys, interviews or focus groups — at your pace, and you can stop at any time.</p>
              </div>
            </div>

            <p className="small text-muted">
              All studies we share have ethics approval. We never pass on your details without your permission.
            </p>

            <div className="card-navy research-cta">
              <h2 className="h3 mt-0">Interested?</h2>
              <p>Let us know and we'll be in touch when a suitable study comes up.</p>
              <Link to="/contact?topic=General enquiry" className="btn btn-light-pill">
                Register my interest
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
