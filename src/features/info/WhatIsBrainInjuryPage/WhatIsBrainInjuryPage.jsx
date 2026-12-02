import { Link } from 'react-router-dom';
import { useTitle } from '@/components/ui';
import PageHero from '@/components/PageHero/PageHero';
import PageSidebar from '@/components/PageSidebar/PageSidebar';
import './WhatIsBrainInjuryPage.css';

const CAUSES = [
  { title: 'Accidents / trauma', text: 'Traumatic brain injury happens when an outside force hits or shakes the brain — for example a fall, a car or bike crash, a sporting injury or an assault.' },
  { title: 'Stroke', text: 'A stroke happens when a blood vessel supplying the brain bleeds or is blocked.' },
  { title: 'Tumour', text: 'Tumours can damage the brain tissue around them as they grow.' },
  { title: 'Infection', text: 'Bacterial or viral infections can inflame the brain covering (meningitis) or the brain itself (encephalitis).' },
  { title: 'Poisoning / toxins', text: 'Alcohol and other substances act as toxins; long-term misuse can damage brain tissue.' },
  { title: 'Hypoxia / anoxia', text: 'Not enough oxygen reaching the brain — for example during a cardiac arrest or near-drowning.' },
  { title: 'Degenerative diseases', text: 'Conditions such as Parkinson’s disease and dementia gradually affect the brain.' },
];

const EFFECTS = [
  { title: 'Fatigue', text: 'Getting exhausted much more quickly, even after small tasks.' },
  { title: 'Memory & thinking', text: 'Trouble remembering new information, concentrating or planning.' },
  { title: 'Emotions & behaviour', text: 'Changes in mood, frustration, anxiety or feeling overwhelmed.' },
  { title: 'Communication', text: 'Finding words, following conversations or reading social cues.' },
  { title: 'Physical & sensory', text: 'Headaches, balance, movement, vision, or sensitivity to light and noise.' },
  { title: 'Daily life', text: 'Changes to work, study, driving, relationships and independence.' },
];

export default function WhatIsBrainInjuryPage() {
  useTitle('What is a brain injury?');
  return (
    <div className="page-what-is-brain-injury">
      <PageHero
        title="What Is A Brain Injury"
        lead="A brain injury is damage to the brain that happens after birth. Every brain injury is different — and so is every person living with one."
        image="/images/tbic-banner.jpg"
        imageAlt="A TBIC flag with the brain logo beside a tree-lined road"
      />

      <div className="container pb-5">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-8 article-body info-body">
            <h2>A brain injury is a “hidden disability”</h2>
            <p>
              Brain injury — sometimes called acquired brain injury, or “ABI” — means any damage to the brain that
              happens after birth. It can be caused by an accident or trauma, a stroke, an infection, alcohol or other
              drugs, or diseases of the brain such as Parkinson’s disease.
            </p>
            <p>
              Brain injury is common. According to the Australian Bureau of Statistics, over 700,000 Australians have a
              brain injury that limits their daily activities. Three in every four are aged 65 or under, as many as two
              in three acquired their injury before the age of 25, and three-quarters are men.
            </p>
            <p>
              Physical disabilities can be easy to see, but changes to thinking, emotions and behaviour are far harder
              to recognise. That's why brain injury is often called a hidden disability — and why being believed and
              understood matters so much.
            </p>

            <h2>Common causes of brain injury</h2>
            <dl className="info-causes">
              {CAUSES.map((c) => (
                <div key={c.title}>
                  <dt>{c.title}</dt>
                  <dd>{c.text}</dd>
                </div>
              ))}
            </dl>

            <h2>Know the signs of stroke</h2>
            <div className="row g-4 align-items-center not-prose">
              <div className="col-sm-6">
                <img
                  className="img-rounded"
                  src="/images/fast-stroke-signs.jpg"
                  alt="Learn the F.A.S.T. signs of stroke: Face drooped? Arms can't be raised? Speech slurred or confused? Time is critical — call 000."
                />
              </div>
              <div className="col-sm-6">
                <p>
                  Stroke is one of the most common causes of acquired brain injury. Remember <strong>F.A.S.T.</strong>:
                  Face, Arms, Speech, Time. If you see any of these signs, <strong>call 000 straight away</strong>.
                </p>
                <Link to="/resources/7">Read the F.A.S.T. checklist</Link>
              </div>
            </div>

            <h2>Common effects</h2>
            <p>Not everyone experiences all of these, and effects can change over time.</p>
            <div className="row g-3 not-prose">
              {EFFECTS.map((e) => (
                <div className="col-sm-6" key={e.title}>
                  <div className="info-effect">
                    <h3 className="h6">{e.title}</h3>
                    <p className="mb-0">{e.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="info-help">
              <h2 className="h4 mt-0">Need help now?</h2>
              <p>
                In an emergency, or if someone may have a new head injury, call <strong>000</strong>. For ongoing
                symptoms, talk to your GP or rehabilitation team.
              </p>
              <p className="mb-0">
                To connect with people who understand, call TBIC on <a href="tel:0493110693">0493 110 693</a> or email{' '}
                <a href="mailto:info@tbic.org.au">info@tbic.org.au</a>.
              </p>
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
