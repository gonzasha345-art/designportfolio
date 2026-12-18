import { useId, useState } from 'react';

export default function SimbaEasterEgg({ message = 'Meet Simba, Head of Purrduct.' }) {
  const messageId = useId();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="simba-egg">
      <button
        className="simba-button"
        type="button"
        aria-label="Meet Simba"
        aria-describedby={messageId}
        aria-expanded={isOpen}
        aria-controls={messageId}
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg viewBox="0 0 32 20" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
          <path className="simba-tail" d="M23 19h6v-1h2v-5h-1v-1h-3v1h-1v2h2v-1h1v3h-6Z" fill="#75483f" />
          <path d="M2 20v-3h1v-3h1v-3h1V8h12v3h2v-1h4v1h3v1h2v2h1v4h1v2ZM9 7h4v1H9Z" fill="#75483f" />
          <path d="M4 19v-2h1v-3h1v-3h1V7h1v1h2v1h3V8h2V7h1v5h2v-1h4v1h3v1h2v2h1v3h-1v1Z" fill="#e99a5c" />
          <g className="simba-ear simba-ear-left">
            <path d="M5 8V5h2v1h2v2Z" fill="#75483f" />
            <path d="M7 7h1v1H7Z" fill="#ce7b6d" />
          </g>
          <g className="simba-ear simba-ear-right">
            <path d="M13 8V6h2V5h2v3Z" fill="#75483f" />
            <path d="M15 7h1v1h-1Z" fill="#ce7b6d" />
          </g>
          <path d="M7 8h1v1H7zm8 0h1v1h-1z" fill="#ce7b6d" />
          <path d="M8 9h1v1h1V9h1v1h1V9h1v1h1V9h1v3h1v3h-1v2h-2v1H8v-1H6v-2H5v-2h1v-2h1V9Z" fill="#f8be7d" />
          <path d="M8 13h1v1H8zm1 1h2v1H9zm4 0h2v1h-2zm2-1h1v1h-1z" fill="#75483f" />
          <path d="M11 15h2v1h-2zm1 1h1v1h-1z" fill="#a35e56" />
          <path d="M6 18h3v2H5v-1h1zm8 0h3v1h1v1h-4z" fill="#fff0d6" />
          <path d="M19 13h2v1h-2zm2 2h2v1h-2zm3-1h2v1h-2z" fill="#ca784b" />
          <path d="M2 19h3v1H2zm4 0h2v1H6zm8 0h3v1h-3zm5 0h9v1h-9z" fill="#75483f" />
        </svg>
      </button>
      <span className="simba-message" id={messageId} hidden={!isOpen}>
        {message}
      </span>
    </div>
  );
}
