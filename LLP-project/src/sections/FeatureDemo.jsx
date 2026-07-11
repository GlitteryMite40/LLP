import React, { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/* ── Terminal line definitions ─────────────────
   Each line has: type, text, and ms delay from trigger point.
   Types drive color styling.
──────────────────────────────────────────────── */
const LINES = [
  { type: 'cmd',     text: '> lumina analyze rental_agreement.pdf',         delay: 0    },
  { type: 'blank',   text: '',                                               delay: 380  },
  { type: 'dim',     text: '■ Reading document...',                          delay: 520  },
  { type: 'ok',      text: '✓ 12 pages loaded  ·  2,847 words',             delay: 1180 },
  { type: 'blank',   text: '',                                               delay: 1500 },
  { type: 'dim',     text: '■ Scanning clauses...',                          delay: 1680 },
  { type: 'blank',   text: '',                                               delay: 2500 },
  { type: 'clause',  text: '[CLAUSE]  §8.2 — Right of Entry',               delay: 2700 },
  { type: 'rule',    text: '────────────────────────────────────',           delay: 2860 },
  { type: 'quote',   text: '"Landlord may enter the premises with',          delay: 2980 },
  { type: 'quote',   text: ' 24-hour written notice for inspection',         delay: 3100 },
  { type: 'quote',   text: ' or maintenance purposes."',                     delay: 3220 },
  { type: 'blank',   text: '',                                               delay: 3500 },
  { type: 'ai',      text: '[LUMINA]  What this means for you:',            delay: 3700 },
  { type: 'rule',    text: '────────────────────────────────────',           delay: 3860 },
  { type: 'explain', text: 'Your landlord can enter with just 24 hours',    delay: 3980 },
  { type: 'explain', text: 'notice. This is legal in most states, but',     delay: 4120 },
  { type: 'explain', text: 'local tenant laws may require longer notice.',   delay: 4260 },
  { type: 'blank',   text: '',                                               delay: 4520 },
  { type: 'warn',    text: '⚠  Risk: MEDIUM  ·  Source: §8.2, line 147  ↗', delay: 4680 },
];

const LINE_COLOR = {
  cmd:     '#a78bfa',
  blank:   'transparent',
  dim:     'rgba(200, 185, 225, 0.38)',
  ok:      '#34d399',
  clause:  '#f59e0b',
  rule:    'rgba(255,255,255,0.08)',
  quote:   'rgba(200, 185, 225, 0.62)',
  ai:      '#a855f7',
  explain: 'rgba(240, 235, 250, 0.82)',
  warn:    '#fb923c',
};

export default function FeatureDemo() {
  const sectionRef  = useRef(null);
  const headingRef  = useRef(null);
  const terminalRef = useRef(null);
  const [lineCount, setLineCount] = useState(0);
  const [started,   setStarted]   = useState(false);

  useEffect(() => {
    if (!started) return;

    const timers = LINES.map((line, i) => {
      return setTimeout(() => {
        setLineCount(i + 1);
      }, line.delay);
    });

    return () => timers.forEach(clearTimeout);
  }, [started]);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Heading reveal
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 35 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 80%', once: true },
        }
      );

      // Terminal panel slide-up
      gsap.fromTo(terminalRef.current,
        { opacity: 0, y: 50, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: terminalRef.current, start: 'top 78%', once: true },
        }
      );

      // Trigger typewriter when terminal enters view
      ScrollTrigger.create({
        trigger: terminalRef.current,
        start: 'top 72%',
        once: true,
        onEnter: () => setStarted(true),
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const isTyping = lineCount < LINES.length;

  return (
    <section
      ref={sectionRef}
      style={{
        padding: 'clamp(7rem, 13vw, 11rem) clamp(1.5rem, 9vw, 9rem)',
        position: 'relative',
      }}
    >
      {/* Top separator */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '10%',
        right: '10%',
        height: 1,
        background: 'linear-gradient(to right, transparent, rgba(168,85,247,0.15), transparent)',
      }} />

      <div style={{ maxWidth: 880, margin: '0 auto' }}>

        {/* Label */}
        <p className="lm-label" style={{ marginBottom: '1.1rem' }}>See it work</p>

        {/* Heading */}
        <h2
          ref={headingRef}
          className="lm-heading"
          style={{ maxWidth: 540, marginBottom: 'clamp(3rem, 6vw, 5rem)', opacity: 0 }}
        >
          AI that reads between<br />
          <span className="lm-accent">the legal lines.</span>
        </h2>

        {/* Terminal window */}
        <div
          ref={terminalRef}
          className="glass"
          style={{
            borderRadius: '1.1rem',
            overflow: 'hidden',
            opacity: 0,
            boxShadow: '0 40px 120px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)',
          }}
        >
          {/* Title bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.85rem 1.2rem',
            borderBottom: '1px solid rgba(255,255,255,0.055)',
            background: 'rgba(0,0,0,0.25)',
          }}>
            {/* Traffic lights */}
            {['#ff5f57', '#ffbd2e', '#28c841'].map((c, i) => (
              <div key={i} style={{
                width: 10, height: 10, borderRadius: '50%',
                background: c, opacity: 0.75, flexShrink: 0,
              }} />
            ))}
            <span style={{
              marginLeft: 'auto',
              marginRight: 'auto',
              fontSize: '0.66rem',
              color: 'rgba(200, 185, 225, 0.3)',
              letterSpacing: '0.06em',
              fontFamily: 'var(--font-mono)',
            }}>
              lumina — analyze
            </span>
          </div>

          {/* Terminal body */}
          <div
            className="lm-terminal"
            style={{
              padding: '1.6rem 1.9rem 2rem',
              minHeight: 420,
              background: 'rgba(4, 2, 12, 0.65)',
            }}
          >
            {LINES.slice(0, lineCount).map((line, i) => (
              <div
                key={i}
                className="lm-terminal-line"
                style={{
                  color: LINE_COLOR[line.type] || 'var(--text-muted)',
                  marginBottom: line.type === 'blank' ? '0.5rem' : '0.12rem',
                  fontStyle: line.type === 'quote' ? 'italic' : 'normal',
                  opacity: line.type === 'blank' ? 0 : 1,
                }}
              >
                {line.text || '\u00A0'}
              </div>
            ))}

            {/* Blinking cursor while typing */}
            {isTyping && lineCount > 0 && (
              <span style={{
                display: 'inline-block',
                width: '0.5em',
                height: '1em',
                background: 'rgba(168, 85, 247, 0.65)',
                verticalAlign: 'middle',
                marginLeft: 2,
                animation: 'lm-blink 0.85s ease-in-out infinite',
              }} />
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
