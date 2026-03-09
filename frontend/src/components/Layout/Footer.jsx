import { useState } from 'react';
import logo from '../../assets/images/logo.png';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: "FAQ's", href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const serviceMenu = [
  { label: 'Tax & Advisory', href: '#tax-advisory' },
  { label: 'Training & Support', href: '#training' },
  { label: 'Business Planning', href: '#planning' },
  { label: 'Financial Reporting', href: '#reporting' },
  { label: 'Compliance & Audit', href: '#compliance' },
];

const latestPosts = [
  { date: '1 Nov 2024', title: 'Five tax moves before 31 December', href: '#', thumb: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=80&h=80&fit=crop' },
  { date: '15 Oct 2024', title: 'What management accounts are really for', href: '#', thumb: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=80&h=80&fit=crop' },
  { date: '28 Sep 2024', title: 'Sole trader vs limited company', href: '#', thumb: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop' },
];

function ChevronIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      // Placeholder: wire to your API or mailing list
      setEmail('');
    }
  };

  return (
    <footer className="footer">
      <div className="footer__newsletter">
        <div className="footer__newsletter-wrap">
          <p className="footer__newsletter-title">Get useful tax and accounting updates</p>
          <form onSubmit={handleSubscribe} className="footer__newsletter-form">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="footer__newsletter-input"
              aria-label="Email for newsletter"
            />
            <button type="submit" className="footer__newsletter-btn">
              Subscribe now
            </button>
          </form>
        </div>
      </div>
      <div className="footer__main">
        <div className="footer__wrap">
          <div className="footer__col footer__col--brand">
            <div className="footer__brand">
              <img src={logo} alt="Company" className="footer__logo" />
            </div>
            <p className="footer__about">
              We’re a small practice with a simple aim: give you numbers you can trust and advice you can use. 
              Bookkeeping, tax, and year-end—without the runaround.
            </p>
          </div>
          <div className="footer__col">
            <h3 className="footer__heading">Quick links</h3>
            <ul className="footer__links">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">
                    <ChevronIcon />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <h3 className="footer__heading">Service menu</h3>
            <ul className="footer__links">
              {serviceMenu.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">
                    <ChevronIcon />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <h3 className="footer__heading">Latest post</h3>
            <ul className="footer__posts">
              {latestPosts.map((post, i) => (
                <li key={i} className="footer__post">
                  <a href={post.href} className="footer__post-link">
                    <img src={post.thumb} alt="" className="footer__post-thumb" width={56} height={56} />
                    <div className="footer__post-meta">
                      <span className="footer__post-date">{post.date}</span>
                      <span className="footer__post-title">{post.title}</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
