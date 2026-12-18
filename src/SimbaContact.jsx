import { useId, useState } from 'react';

export default function SimbaContact() {
  const messageId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  return (
    <div className={`simba-contact-scene${animationKey ? ' is-animated' : ''}`}>
      <button
        className="simba-contact-button"
        type="button"
        aria-label="Meet Simba"
        aria-describedby={messageId}
        aria-expanded={isOpen}
        aria-controls={messageId}
        onMouseEnter={() => setAnimationKey(key => key + 1)}
        onClick={() => {
          setIsOpen(open => !open);
          setAnimationKey(key => key + 1);
        }}
      >
      <svg className="simba-contact-sprite" viewBox="0 -6 40 46" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
        <g key={animationKey} className="simba-contact-cat">
          <g className="simba-contact-tail">
            <path d="M27 29h4v-2h2v-6h-2v-3h2v-2h3v2h2v10h-2v3h-3v2h-6Z" fill="#382a2d" />
            <path d="M29 30h4v-2h2v-3h1v-6h-2v8h-2v1h-3Z" fill="#e58749" />
            <path d="M34 19h2v3h-2Z" fill="#ffd49d" />
          </g>
          <path d="M12 35v-2h-2V23h2v-3h3v-2h10v2h3v3h2v10h-2v2Z" fill="#382a2d" />
          <path d="M12 31v-8h2v-2h3v-1h6v1h3v2h2v8h-2v2H14v-2Z" fill="#e58749" />
          <path d="M16 24h8v2h2v6H14v-6h2Z" fill="#f6bd7e" />
          <path d="M13 30h5v3h-5zm9 0h5v3h-5z" fill="#ffe1b4" />
          <path d="M9 18v-6h2V6h3v2h2v2h7V8h2V6h3v6h2v6h-2v3h-3v2H14v-2h-3v-3Z" fill="#382a2d" />
          <path d="M11 17v-5h2V8h1v2h2v2h8v-2h2V8h1v4h1v5h-2v2h-2v2h-9v-2h-2v-2Z" fill="#f4a65f" />
          <path d="M13 9h1v2h-1zm13 0h1v2h-1z" fill="#dc7d78" />
          <path d="M17 11h2v2h-2zm4 0h2v2h-2z" fill="#d77b40" />
          <path d="M14 14h2v3h-2zm10 0h2v3h-2z" fill="#382a2d" />
          <path d="M13 18h3v1h-3zm11 0h3v1h-3z" fill="#e98578" />
          <path d="M17 17h6v2h-1v1h-4v-1h-1Z" fill="#ffe1b4" />
          <path d="M19 17h2v1h-2z" fill="#8d4a47" />
          <path className="simba-contact-tongue" d="M19 19h2v2h-2Z" fill="#dd7d80" />
          <g className="simba-contact-paw">
            <path d="M12 31v-6h2v-2h3v2h1v6Z" fill="#382a2d" />
            <path d="M14 29v-4h2v4Z" fill="#f4a65f" />
            <path d="M14 25h2v2h-2Z" fill="#ffe1b4" />
          </g>
        </g>
      </svg>
      </button>
      <span className="simba-message" id={messageId} hidden={!isOpen}>
        Get in touch with us!
      </span>
    </div>
  );
}
