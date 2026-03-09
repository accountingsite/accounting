import { useState } from 'react';

function SuccessModal({ onClose }) {
  return (
    <div className="contact-modal" role="dialog" aria-labelledby="contact-modal-title" aria-modal="true">
      <div className="contact-modal__backdrop" onClick={onClose} aria-hidden />
      <div className="contact-modal__confetti" aria-hidden>
        {[...Array(24)].map((_, i) => (
          <span key={i} className="contact-modal__confetti-piece" style={{ '--i': i }} />
        ))}
      </div>
      <div className="contact-modal__card">
        <div className="contact-modal__icon-wrap">
          <span className="contact-modal__check" aria-hidden>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>
        </div>
        <h2 id="contact-modal-title" className="contact-modal__title">Message sent!</h2>
        <p className="contact-modal__subtitle">We’ll get back to you within 24 hours.</p>
        <div className="contact-modal__achievement">
          <span className="contact-modal__badge">Achievement unlocked</span>
          <span className="contact-modal__achievement-text">Great communicator</span>
          <span className="contact-modal__xp">+50 XP</span>
        </div>
        <button type="button" className="contact-modal__btn" onClick={onClose}>
          Nice one
        </button>
      </div>
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder: wire to your API
    setShowSuccess(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <>
      <section className="contact" id="contact">
        <div className="contact__wrap">
          <div className="contact__header">
            <h2 className="contact__title">Contact us</h2>
            <p className="contact__intro">
              Have a question or ready to get started? Send us a message and we’ll reply within 24 hours.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="contact__form">
            <div className="contact__row">
              <label htmlFor="contact-name" className="contact__label">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="contact__input"
                placeholder="Your name"
                required
              />
            </div>
            <div className="contact__row">
              <label htmlFor="contact-email" className="contact__label">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="contact__input"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="contact__row">
              <label htmlFor="contact-phone" className="contact__label">
                Phone <span className="contact__optional">(optional)</span>
              </label>
              <input
                id="contact-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="contact__input"
                placeholder="+1 234 567 8900"
              />
            </div>
            <div className="contact__row">
              <label htmlFor="contact-message" className="contact__label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="contact__input contact__textarea"
                placeholder="What can we help you with?"
                rows={5}
                required
              />
            </div>
            <button type="submit" className="contact__submit">
              Send message
            </button>
          </form>
        </div>
      </section>
      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} />}
    </>
  );
}
