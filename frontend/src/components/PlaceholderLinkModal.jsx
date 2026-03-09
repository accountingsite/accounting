export default function PlaceholderLinkModal({ isOpen, onClose, message = 'On your real site this will link to a dedicated page on your website.' }) {
  if (!isOpen) return null;

  return (
    <div className="placeholder-modal" role="dialog" aria-labelledby="placeholder-modal-title" aria-modal="true">
      <div className="placeholder-modal__backdrop" onClick={onClose} aria-hidden />
      <div className="placeholder-modal__card">
        <div className="placeholder-modal__icon" aria-hidden>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
        </div>
        <h2 id="placeholder-modal-title" className="placeholder-modal__title">Placeholder link</h2>
        <p className="placeholder-modal__text">{message}</p>
        <button type="button" className="placeholder-modal__btn" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
}
