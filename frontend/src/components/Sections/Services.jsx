const services = [
  {
    id: 'consultancy',
    title: 'Tax & Advisory',
    description: 'We work with you on structure and timing so you pay the right amount of tax—no nasty surprises, no last-minute scrambles.',
    href: '#tax-advisory',
    featured: true,
    icon: 'grid',
  },
  {
    id: 'training',
    title: 'Training & Support',
    description: 'Hands-on help for your team: from using your books to understanding reports. We’re on call when you need a second opinion.',
    href: '#training',
    featured: false,
    icon: 'person',
  },
  {
    id: 'brand',
    title: 'Business Planning',
    description: 'Cash flow, budgets, and planning that actually get used. We keep the numbers simple and tied to the decisions you make.',
    href: '#planning',
    featured: false,
    icon: 'chart',
  },
  {
    id: 'reporting',
    title: 'Financial Reporting',
    description: 'Management accounts, year-end packs, or one-off reports—prepared on time, in plain English, ready for you or your bank.',
    href: '#reporting',
    featured: false,
    icon: 'grid-sm',
  },
  {
    id: 'compliance',
    title: 'Compliance & Audit',
    description: 'Returns, filings, and audits handled properly so you stay compliant and can get on with running the business.',
    href: '#compliance',
    featured: false,
    icon: 'stack',
  },
];

function IconGrid() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function IconPerson() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  );
}

function IconChart() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 3v18h18" />
      <path d="M7 14l4-4 4 4 5-5" />
    </svg>
  );
}

function IconGridSm() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="8" height="8" rx="1" />
      <rect x="13" y="3" width="8" height="8" rx="1" />
      <rect x="3" y="13" width="8" height="8" rx="1" />
      <rect x="13" y="13" width="8" height="8" rx="1" />
    </svg>
  );
}

function IconStack() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
    </svg>
  );
}

const iconMap = {
  grid: IconGrid,
  person: IconPerson,
  chart: IconChart,
  'grid-sm': IconGridSm,
  stack: IconStack,
};

import { useState } from 'react';
import PlaceholderLinkModal from '../PlaceholderLinkModal';

const PLACEHOLDER_MESSAGE = 'On your real site this will link to a dedicated service section on your website.';

export default function Services() {
  const [placeholderOpen, setPlaceholderOpen] = useState(false);

  return (
    <section className="services" id="services">
      <PlaceholderLinkModal
        isOpen={placeholderOpen}
        onClose={() => setPlaceholderOpen(false)}
        message={PLACEHOLDER_MESSAGE}
      />
      <div className="services__wrap">
        <div className="services__intro">
          <h2 className="services__title">Our Services</h2>
          <p className="services__lead">
            We offer a full range of accounting and tax services—whether you need ongoing bookkeeping, one-off advice, or help at year-end.
          </p>
          <a href="#contact" className="services__cta">Talk to us</a>
        </div>
        <div className="services__grid">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <article
                key={service.id}
                className={`services__card ${service.featured ? 'services__card--featured' : ''}`}
              >
                <div className="services__card-icon" aria-hidden>
                  {Icon && <Icon />}
                </div>
                <h3 className="services__card-title">{service.title}</h3>
                <p className="services__card-desc">{service.description}</p>
                <button
                  type="button"
                  className="services__card-link"
                  onClick={() => setPlaceholderOpen(true)}
                >
                  Read more
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
