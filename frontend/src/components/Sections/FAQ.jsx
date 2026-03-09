import { useState } from 'react';

const items = [
  {
    id: 1,
    question: 'What do you need from me to get started?',
    answer: 'Usually just a quick call or email to understand what you need—bookkeeping, tax return, ongoing support, or a one-off job. We’ll tell you what documents or access we need (e.g. bank feeds, invoices) and get things moving.',
  },
  {
    id: 2,
    question: 'Do you work with businesses outside my area?',
    answer: 'Yes. We work with clients remotely across the country. We use secure sharing for documents and are set up for video calls, so location isn’t a barrier.',
  },
  {
    id: 3,
    question: 'How do you charge—fixed fee or hourly?',
    answer: 'It depends on the work. For regular bookkeeping or monthly management accounts we often quote a fixed monthly fee. For one-off jobs (e.g. a tax return, setting up the books) we’ll give you a fixed quote so you know the cost up front. We’ll always be clear before you commit.',
  },
  {
    id: 4,
    question: 'When can I get my year-end accounts and tax return done?',
    answer: 'We’ll agree a timeline with you. For most small businesses we can have year-end accounts and the relevant tax work done within a few weeks once we have all the information. We’ll keep you updated so there are no surprises.',
  },
  {
    id: 5,
    question: 'What if I’ve fallen behind with my records or tax?',
    answer: 'We help catch-up work all the time. We’ll work out what’s missing, get things up to date, and deal with HMRC if needed. The sooner we start, the easier it is to sort out.',
  },
];

function ChevronIcon({ open }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`faq__chevron ${open ? 'faq__chevron--open' : ''}`}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="faq" id="faq">
      <div className="faq__wrap">
        <h2 className="faq__title">Frequently asked questions</h2>
        <p className="faq__intro">
          Quick answers to the things we get asked most. If yours isn’t here, get in touch.
        </p>
        <div className="faq__list">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}
              >
                <button
                  type="button"
                  className="faq__question"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  id={`faq-question-${item.id}`}
                >
                  <span className="faq__question-text">{item.question}</span>
                  <ChevronIcon open={isOpen} />
                </button>
                <div
                  id={`faq-answer-${item.id}`}
                  className="faq__answer-wrap"
                  role="region"
                  aria-labelledby={`faq-question-${item.id}`}
                >
                  <p className="faq__answer">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
