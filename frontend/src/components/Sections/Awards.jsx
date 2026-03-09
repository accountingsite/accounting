const stats = [
  { number: '370+', label: 'Happy Clients', icon: 'users' },
  { number: '50+', label: 'Partners', icon: 'handshake' },
  { number: '150+', label: 'Case Studies', icon: 'folder' },
  { number: '90+', label: 'Awards Won', icon: 'trophy' },
];

function IconUsers() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconHandshake() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function IconFolder() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function IconTrophy() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path d="M7 4h10v4a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V4z" />
      <path d="M7 4V2h10v2" />
      <path d="M7 8h10" />
      <path d="M4 8v2a4 4 0 0 0 4 4h1" />
      <path d="M20 8v2a4 4 0 0 1-4 4h-1" />
      <path d="M6 12h2" />
      <path d="M16 12h2" />
    </svg>
  );
}

const iconMap = {
  users: IconUsers,
  handshake: IconHandshake,
  folder: IconFolder,
  trophy: IconTrophy,
};

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function Awards() {
  return (
    <section className="awards" id="awards">
      <div className="awards__wrap">
        <div className="awards__content">
          <h2 className="awards__title">Awards & recognition</h2>
          <p className="awards__text">
            Our team holds recognised qualifications and has been cited for client service and technical excellence. We bring that same standard to every job, big or small.
          </p>
          <div className="awards__call">
            <span className="awards__call-icon" aria-hidden>
              <PhoneIcon />
            </span>
            <div className="awards__call-text">
              <span className="awards__call-label">Want to chat? Call us</span>
              <a href="tel:+1234567890" className="awards__call-number">
                +123 456 7890
              </a>
            </div>
          </div>
        </div>
        <div className="awards__grid">
          {stats.map((stat) => {
            const Icon = iconMap[stat.icon];
            return (
              <div key={stat.label} className="awards__card">
                <div className="awards__card-icon" aria-hidden>
                  {Icon && <Icon />}
                </div>
                <span className="awards__card-number">{stat.number}</span>
                <span className="awards__card-label">{stat.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
