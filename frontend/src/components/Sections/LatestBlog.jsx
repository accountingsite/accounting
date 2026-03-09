const posts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=360&fit=crop',
    date: '1 Nov 2024',
    comments: 0,
    title: 'Five tax moves to make before 31 December',
    excerpt: 'A short checklist of things that can save you tax or hassle if you act before the year rolls over.',
    href: '#',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=360&fit=crop',
    date: '15 Oct 2024',
    comments: 2,
    title: 'What your management accounts are really for',
    excerpt: 'Not just for the bank—here’s how to use your monthly numbers to run the business better.',
    href: '#',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=360&fit=crop',
    date: '28 Sep 2024',
    comments: 1,
    title: 'Sole trader vs limited company: a quick reality check',
    excerpt: 'The question we get asked most. We walk through the real trade-offs, not just the theory.',
    href: '#',
  },
];

function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

import { useState } from 'react';
import PlaceholderLinkModal from '../PlaceholderLinkModal';

const PLACEHOLDER_MESSAGE = 'On your real site this will link to a dedicated blog post on your website.';

export default function LatestBlog() {
  const [placeholderOpen, setPlaceholderOpen] = useState(false);

  return (
    <section className="blog" id="blog">
      <PlaceholderLinkModal
        isOpen={placeholderOpen}
        onClose={() => setPlaceholderOpen(false)}
        message={PLACEHOLDER_MESSAGE}
      />
      <div className="blog__wrap">
        <h2 className="blog__title">From the blog</h2>
        <p className="blog__intro">
          Plain-language articles on tax, bookkeeping, and running a small business—no jargon, no fluff.
        </p>
        <div className="blog__grid">
          {posts.map((post) => (
            <article key={post.id} className="blog__card">
              <div className="blog__card-image-wrap">
                <img
                  src={post.image}
                  alt=""
                  className="blog__card-image"
                />
                <div className="blog__card-meta">
                  <span className="blog__card-date">
                    <CalendarIcon />
                    {post.date}
                  </span>
                  <span className="blog__card-comments">
                    <CommentIcon />
                    {post.comments}
                  </span>
                </div>
              </div>
              <div className="blog__card-body">
                <h3 className="blog__card-title">{post.title}</h3>
                <p className="blog__card-excerpt">{post.excerpt}</p>
                <button
                  type="button"
                  className="blog__card-link"
                  onClick={() => setPlaceholderOpen(true)}
                >
                  Read more
                  <ArrowIcon />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
