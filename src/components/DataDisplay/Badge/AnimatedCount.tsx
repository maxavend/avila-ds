import { useState } from 'react';

/** Private digit layers: only changed digits replay, including rapid updates. */
export function AnimatedCount({ value }: { value: number }) {
  const text = String(value);
  const [snapshot, setSnapshot] = useState({ text, previous: text, revision: 0 });
  if (snapshot.text !== text) {
    setSnapshot({ text, previous: snapshot.text, revision: snapshot.revision + 1 });
  }
  return (
    <span key={snapshot.revision} aria-hidden="true" className={`t-digit-group${snapshot.revision > 0 ? ' is-animating' : ''}`}>
      {Array.from(text, (digit, index) => (
        <span
          key={index}
          className="t-digit"
          data-same={snapshot.previous.length === text.length && snapshot.previous[index] === digit ? '' : undefined}
          style={{ animationDelay: `calc(var(--duration-stagger) * ${Math.min(index, 5)})` }}
        >{digit}</span>
      ))}
    </span>
  );
}
