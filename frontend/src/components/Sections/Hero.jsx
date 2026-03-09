import heroImage from '../../assets/images/hero.avif';

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__wrap">
        <div className="hero__content">
          <div className="hero__body">
            <h1 className="hero__title">
              Your numbers, <span className="hero__title-accent">under control</span>.
            </h1>
            <p className="hero__text">
              Straightforward accounting and tax support for small businesses and individuals.
              We handle the detail so you can run your business—or your life—without the guesswork.
            </p>
            <div className="hero__actions">
              <a href="#services" className="hero__btn">
                See how we help
              </a>
              <a href="tel:+2134567890" className="hero__phone">
                <span className="hero__cta-icon">
                  <PhoneIcon />
                </span>
                SCHEDULE MY FREE CALL +213 456 7890
              </a>
            </div>
          </div>
          <div className="hero__image-wrap">
            <img src={heroImage} alt="Person working comfortably with laptop and financial growth" className="hero__image" />
          </div>
        </div>
      </div>
    </section>
  );
}
