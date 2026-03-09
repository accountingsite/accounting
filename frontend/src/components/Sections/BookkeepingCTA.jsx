import ctaImage from '../../assets/images/bookkeeping-cta.avif';

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function BookkeepingCTA() {
  return (
    <section className="cta-banner" id="bookkeeping">
      <div className="cta-banner__wrap">
        <div className="cta-banner__content">
          <p className="cta-banner__kicker">Bookkeeping</p>
          <h2 className="cta-banner__title">
            Get your books in order—without the headache
          </h2>
          <p className="cta-banner__highlight">Professional bookkeeping, done your way</p>
          <a href="#consultation" className="cta-banner__btn">
            Book a free call
            <ArrowIcon />
          </a>
          <div className="cta-banner__phone">
            <span className="cta-banner__phone-icon">
              <PhoneIcon />
            </span>
            <div className="cta-banner__phone-text">
              <span className="cta-banner__phone-label">Prefer to talk? Call us</span>
              <a href="tel:+1234567890" className="cta-banner__phone-number">
                +123 456 7890
              </a>
            </div>
          </div>
        </div>
        <div className="cta-banner__image-wrap">
          <img
            src={ctaImage}
            alt=""
            className="cta-banner__image"
          />
        </div>
      </div>
    </section>
  );
}
