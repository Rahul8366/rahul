import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

export const CardHoverContext = createContext(0);

function splitWordsIntoGraphemes(text) {
  if (!text) return [];
  const words = String(text).split(' ');
  const hasSegmenter = typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function';
  const segmenter = hasSegmenter ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
  const isIndicChar = /^[\u0C80-\u0CFF\u0900-\u097F]/;

  return words.map((word) => {
    const raw = segmenter ? [...segmenter.segment(word)].map((s) => s.segment) : Array.from(word);
    const clusters = [];

    // Merge Virama (Kannada \u0CCD / Devanagari \u094D) & ZWJ (\u200D) with the next Indic grapheme
    // so ottaksharas / conjuncts (e.g., ನ್ನ, ಗ್ಲಿ, ಟ್ಟಿ, ಶ್ರೀ) render intact without breaking ligatures.
    for (let i = 0; i < raw.length; i++) {
      let cluster = raw[i];
      while (
        (cluster.endsWith('\u0CCD') || cluster.endsWith('\u094D') || cluster.endsWith('\u200D')) &&
        i + 1 < raw.length &&
        isIndicChar.test(raw[i + 1])
      ) {
        i++;
        cluster += raw[i];
      }
      clusters.push(cluster);
    }

    return clusters;
  });
}

export default function CinematicText({
  text,
  className = '',
  charClassName = '',
  staggerMs = 95,
  as: Component = 'span',
  triggerOnHover = true,
}) {
  const containerRef = useRef(null);
  const lastTriggerRef = useRef(0);
  const cardHoverSeq = useContext(CardHoverContext);

  const [inView, setInView] = useState(false);
  const [playSeq, setPlaySeq] = useState(0);

  // Trigger letter-by-letter animation when scrolled into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      setPlaySeq((s) => s + 1);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          setPlaySeq((s) => s + 1);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Trigger replay when enclosing TiltCard is hovered/touched
  useEffect(() => {
    if (cardHoverSeq > 0 && triggerOnHover) {
      replayAnimation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardHoverSeq]);

  // Also replay softly when text language changes
  useEffect(() => {
    if (inView) {
      setPlaySeq((s) => s + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const replayAnimation = () => {
    const now = Date.now();
    if (now - lastTriggerRef.current < 700) return;
    lastTriggerRef.current = now;
    setInView(true);
    setPlaySeq((s) => s + 1);
  };

  const words = useMemo(() => splitWordsIntoGraphemes(text), [text]);

  let runningIdx = 0;

  return (
    <Component
      ref={containerRef}
      onMouseEnter={triggerOnHover ? replayAnimation : undefined}
      onTouchStart={triggerOnHover ? replayAnimation : undefined}
      className={`inline-flex flex-wrap justify-center items-baseline gap-x-[0.28em] ${className}`}
      style={{ perspective: '600px' }}
    >
      {words.map((chars, wordIdx) => (
        <span key={`w-${wordIdx}`} className="inline-flex whitespace-nowrap">
          {chars.map((char, charIdx) => {
            const globalIndex = runningIdx++;
            if (!inView) {
              return (
                <span key={`${wordIdx}-${charIdx}`} className={`inline-block opacity-0 ${charClassName}`}>
                  {char}
                </span>
              );
            }
            return (
              <span
                key={`${playSeq}-${wordIdx}-${charIdx}`}
                style={{
                  animationDelay: `${Math.min(globalIndex * staggerMs, 2400)}ms`,
                }}
                className={`cinematic-char ${charClassName}`}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </Component>
  );
}
