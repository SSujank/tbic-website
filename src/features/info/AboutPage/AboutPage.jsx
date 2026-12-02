import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useTitle } from '@/components/ui';
import PageHero from '@/components/PageHero/PageHero';
import PageSidebar from '@/components/PageSidebar/PageSidebar';
import './AboutPage.css';

const GALLERY = [
  { src: '/images/community-evening.jpg', alt: 'Members enjoying an evening get-together by the water' },
  { src: '/images/events-picnic.jpg', alt: 'Members relaxing on picnic rugs at a Picnic in the Park' },
  { src: '/images/sailability.jpg', alt: 'Colourful sailing dinghies on the water at a Sailability day' },
  { src: '/images/picnic-lunch.jpg', alt: 'Members sharing lunch at a Picnic in the Park' },
  { src: '/images/expo-selfie.jpg', alt: 'TBIC volunteers having fun at an expo' },
  { src: '/images/community-ride.jpg', alt: 'Members on a community bike ride beside a TBIC banner' },
  { src: '/images/half-marathon.jpg', alt: 'A TBIC supporter holding his "Never give up" half-marathon bib' },
];

const VALUES = [
  { title: 'Respect', text: 'Everyone is treated with dignity and supported to live with confidence.' },
  { title: 'Empathy', text: 'We listen, support and advocate with care, because every story matters.' },
  { title: 'Connection', text: 'Nobody should feel alone — we bring people, families and services together.' },
  { title: 'Integrity', text: 'We are transparent, accountable and guided by the voices of our community.' },
];

export default function AboutPage() {
  useTitle('About us');
  const [photo, setPhoto] = useState(0);

  return (
    <div className="page-about">
      <PageHero title="About" image="/images/team-finalist.jpg" imageAlt="TBIC team members celebrating with a community award certificate" />

      <div className="container pb-5">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-8 article-body about-body">
            <h2>The Brain Injury Community Inc.</h2>
            <p>
              Founded in 2021, The Brain Injury Community Inc. is a not-for-profit charity that provides a range of
              support services for people who have been impacted by brain injury and disability. We promote quality of
              life, self-determination and choice through information, specialist support, networking and events — and
              by connecting brain injury survivors with each other and with service providers in their local area.
            </p>

            <h2>Our Mission, Vision and Values</h2>
            <p>
              When Angela Kalantzis founded The Brain Injury Community Inc. in 2021, her mission was to make a genuine
              difference to the lives of people impacted by brain injury and their families. That same passion still
              drives us today.
            </p>
            <p>
              We provide tailored information, services and support for Australians with brain injury, their carers,
              family members and organisations. By connecting people to support networks and the right organisations,
              we influence awareness and change for those most in need.
            </p>

            <figure className="about-gallery">
              <img className="img-rounded about-gallery-main" src={GALLERY[photo].src} alt={GALLERY[photo].alt} />
              <div className="about-gallery-thumbs" role="group" aria-label="Choose a photo">
                {GALLERY.map((g, i) => (
                  <button key={g.src} type="button" aria-pressed={i === photo} onClick={() => setPhoto(i)}>
                    <img src={g.src} alt="" />
                    <span className="visually-hidden">Show photo {i + 1}: {g.alt}</span>
                  </button>
                ))}
              </div>
            </figure>

            <h2>Our Mission</h2>
            <p className="fw-bold">Reach, Connect and Support.</p>
            <p>
              Our mission is to support people impacted by brain injury by connecting communities, offering support
              services, running networking events, and linking brain injury survivors and those affected by brain injury
              with service providers.
            </p>

            <h2>Our Vision</h2>
            <p>To raise awareness and drive positive change for our community and wider society through education.</p>

            <h2>Our Values</h2>
            <div className="row g-3 not-prose">
              {VALUES.map((v) => (
                <div className="col-sm-6" key={v.title}>
                  <div className="about-value">
                    <h3 className="h5">{v.title}</h3>
                    <p className="mb-0">{v.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="card-navy about-join">
              <h2 className="h3 mt-0">Be part of our community</h2>
              <p>Membership is free for people affected by brain injury and their families.</p>
              <Link to="/register" className="btn btn-light-pill">
                Join as a member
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
