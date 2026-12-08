interface MarqueeProps {
  items: string[];
  className?: string;
  duration?: number;
}

export function Marquee({ items, className = '', duration = 42 }: MarqueeProps) {
  const row = (
    <div className="marquee__row" aria-hidden="true">
      {items.map((item, i) => (
        <span className="marquee__item" key={`${item}-${i}`}>
          <span>{item}</span>
          <svg viewBox="0 0 24 24" className="marquee__star" aria-hidden="true">
            <path
              d="M12 1c1.3 5.8 3.9 8.4 9.7 9.7-5.8 1.3-8.4 3.9-9.7 9.7-1.3-5.8-3.9-8.4-9.7-9.7C8.1 9.4 10.7 6.8 12 1Z"
              fill="currentColor"
            />
          </svg>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee ${className}`}>
      <div className="marquee__track" style={{ animationDuration: `${duration}s` }}>
        {row}
        {row}
      </div>
    </div>
  );
}
