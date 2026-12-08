import { useId } from 'react';

export function Stamp({ text, className = '' }: { text: string; className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <div className={`stamp ${className}`} aria-hidden="true">
      <svg viewBox="0 0 140 140">
        <defs>
          <path id={`stamp-${id}`} d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" />
        </defs>
        <text className="stamp__text">
          <textPath href={`#stamp-${id}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="stamp__center">
        <svg viewBox="0 0 24 24">
          <path
            d="M12 1c1.3 5.8 3.9 8.4 9.7 9.7-5.8 1.3-8.4 3.9-9.7 9.7-1.3-5.8-3.9-8.4-9.7-9.7C8.1 9.4 10.7 6.8 12 1Z"
            fill="currentColor"
          />
        </svg>
      </span>
    </div>
  );
}
