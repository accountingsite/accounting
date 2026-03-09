const testimonials = [
  {
    id: 1,
    quote: 'Finally, an accountant who explains things in English. Our year-end was sorted in no time and we actually understood what went in the return.',
    name: 'Jessica L.',
    country: 'AUS',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
  },
  {
    id: 2,
    quote: 'We switched to them for monthly management accounts and never looked back. Reports arrive on time, they’re easy to read, and our bank was impressed.',
    name: 'Edger D.',
    country: 'USA',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
  },
  {
    id: 3,
    quote: 'They helped us set up our books properly when we were still figuring things out. Now we’re growing and the numbers actually make sense.',
    name: 'Joseph C.',
    country: 'NZ',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
  },
];

function QuoteIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6 17h3l2-4V7H5v6h3l-2 4zm8 0h3l2-4V7h-6v6h3l-2 4z" />
    </svg>
  );
}

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__wrap">
        <h2 className="testimonials__title">What our clients say</h2>
        <p className="testimonials__intro">
          Real feedback from business owners and individuals we’ve worked with—in their words.
        </p>
        <div className="testimonials__grid">
          {testimonials.map((t) => (
            <article key={t.id} className="testimonials__card">
              <div className="testimonials__quote-icon" aria-hidden>
                <QuoteIcon />
              </div>
              <blockquote className="testimonials__quote">{t.quote}</blockquote>
              <div className="testimonials__author">
                <img
                  src={t.avatar}
                  alt=""
                  className="testimonials__avatar"
                  width={48}
                  height={48}
                />
                <div className="testimonials__meta">
                  <span className="testimonials__name">{t.name}</span>
                  <span className="testimonials__country">{t.country}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="testimonials__pagination" aria-hidden>
          <span className="testimonials__dot testimonials__dot--active" />
          <span className="testimonials__dot" />
        </div>
      </div>
    </section>
  );
}
