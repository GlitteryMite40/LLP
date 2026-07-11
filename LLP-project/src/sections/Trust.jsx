import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const PILLARS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    title: 'End-to-End Encrypted',
    body: 'Your documents are encrypted at upload and never stored after your session ends. We cannot read what you share.',
    accent: '#06b6d4',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
      </svg>
    ),
    title: 'Grounded AI',
    body: 'Every answer is grounded in your document. Lumina never hallucinates — it stays within the four corners of what you uploaded.',
    accent: '#a855f7',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Session Isolated',
    body: 'Each conversation is completely isolated. Your documents and queries never train AI models — not now, not ever.',
    accent: '#818cf8',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    title: 'Source-Cited Answers',
    body: 'Every AI explanation links to the exact clause, section, and line number in your document. Verify everything yourself.',
    accent: '#34d399',
  },
];

export default function Trust() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardRefs   = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 35 },
        {
          opacity: 1, y: 0, duration: 1.05, ease: 'power3.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 80%', once: true },
        }
      );

      // Cards stagger in from below
      gsap.fromTo(
        cardRefs.current.filter(Boolean),
        { opacity: 0, y: 32, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRefs.current[0],
            start: 'top 82%',
            once: true,
          },
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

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

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Label */}
        <p className="lm-label" style={{ marginBottom: '1.1rem' }}>Built to trust</p>

        {/* Heading */}
        <h2
          ref={headingRef}
          className="lm-heading"
          style={{ maxWidth: 560, marginBottom: 'clamp(3rem, 6vw, 5rem)', opacity: 0 }}
        >
          Privacy isn't a feature.<br />
          <span className="lm-accent">It's the foundation.</span>
        </h2>

        {/* 2×2 card grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.15rem',
        }}>
          {PILLARS.map((pillar, i) => (
            <div
              key={i}
              ref={el => (cardRefs.current[i] = el)}
              className="glass glass-hover"
              style={{
                padding: 'clamp(1.5rem, 2.2vw, 2rem)',
                borderRadius: '1.1rem',
                opacity: 0,
                cursor: 'default',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Corner glow */}
              <div style={{
                position: 'absolute',
                top: -50,
                left: -50,
                width: 130,
                height: 130,
                borderRadius: '50%',
                background: pillar.accent,
                opacity: 0.045,
                filter: 'blur(32px)',
                pointerEvents: 'none',
                animation: 'lm-glow-breathe 4s ease-in-out infinite',
              }} />

              {/* Icon badge */}
              <div style={{
                width: 40,
                height: 40,
                borderRadius: '10px',
                background: `${pillar.accent}16`,
                border: `1px solid ${pillar.accent}22`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: pillar.accent,
                marginBottom: '1.25rem',
                flexShrink: 0,
              }}>
                {pillar.icon}
              </div>

              {/* Title */}
              <h3 style={{
                fontSize: '0.95rem',
                fontWeight: 500,
                letterSpacing: '-0.005em',
                marginBottom: '0.6rem',
                color: 'var(--text-primary)',
              }}>
                {pillar.title}
              </h3>

              {/* Body */}
              <p style={{
                fontSize: '0.82rem',
                color: 'var(--text-muted)',
                lineHeight: 1.75,
              }}>
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
