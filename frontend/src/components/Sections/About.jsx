const bullets = [
  'We focus on tax and structure so you keep more of what you earn and stay on the right side of the rules.',
  'Clear communication and no jargon: you’ll know what’s been done and what it means for you.',
  'Planning and advice that fits your situation—whether you’re self-employed, running a company, or managing investments.',
  'Long-term relationships: we get to know your numbers so we can spot opportunities and risks early.',
];

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about__wrap">
        <div className="about__media">
          <div className="about__image-wrap">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=560&h=700&fit=crop"
              alt="Charlene Assam, CPA"
              className="about__image"
            />
          </div>
          <div className="about__experience-box">
            <span className="about__experience-headline">20+ Years</span>
            <span className="about__experience-sublabel">of proven experience</span>
          </div>
        </div>
        <div className="about__content">
          <p className="about__kicker">Meet Charlene Assam, CPA</p>
          <h2 className="about__title">
            Tax and accounting support that’s clear, practical, and on your side.
          </h2>
          <p className="about__text">
            Charlene founded the practice to give small businesses and individuals the same quality of advice and attention that larger firms reserve for big clients—without the complexity or the big-firm price tag.
          </p>
          <ul className="about__list">
            {bullets.map((item, i) => (
              <li key={i} className="about__list-item">
                <span className="about__check" aria-hidden>
                  <CheckIcon />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <a href="#more-about" className="about__cta">
            My story
            <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
