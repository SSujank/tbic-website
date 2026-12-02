// Page banner in the style of TBIC's current website:
// breadcrumb + big teal heading on the left, a dome-shaped photo on the right.
import { Link } from 'react-router-dom';
import './PageHero.css';

export default function PageHero({ title, lead, image, imageAlt = '', crumbs = [], children, eyebrow }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-center">
          <div className="col-lg-6">
            <nav aria-label="Breadcrumb">
              <ol className="page-hero-crumbs">
                <li>
                  <Link to="/">Home</Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.label}>{c.to ? <Link to={c.to}>{c.label}</Link> : c.label}</li>
                ))}
                <li aria-current="page">{title}</li>
              </ol>
            </nav>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h1 className="page-hero-title display-title">{title}</h1>
            {lead && <p className="page-hero-lead">{lead}</p>}
            {children}
          </div>
          {image && (
            <div className="col-lg-6">
              <div className="page-hero-media">
                <img className="img-dome page-hero-img" src={image} alt={imageAlt} />
                <img className="page-hero-mark" src="/images/brain-mark.png" alt="" aria-hidden="true" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
