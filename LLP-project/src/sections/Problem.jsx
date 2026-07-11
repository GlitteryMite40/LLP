import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const PAIN_POINTS = [
  {
    num: '01',
    headline: 'Written to confuse, not to clarify.',
    body: 'Legal language is designed to be precise — not readable. Most contracts are written at 18th-grade reading level. The average adult reads at 8th.',
    stat: '83%',
    statNote: 'of people sign contracts they haven\'t fully read.',
  },
  {
    num: '02',
    headline: 'Dense. Formatted to discourage reading.',
    body: 'Your rental agreement. Your insurance policy. Your employment contract. Long, formatted to look official, designed to make skipping easy.',
    stat: '12+',
    statNote: 'pages in the average rental agreement.',
  },
  {
    num: '03',
    headline: 'One missed clause. Real consequences.',
    body: 'Auto-renewal traps. Hidden termination fees. Non-compete clauses buried in appendices. The stakes are always high. The font is always small.',
    stat: '$2,400',
    statNote: 'average cost of a misunderstood contract clause.',
  },
];

export default function Problem() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Main heading reveal
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      // Pain point rows staggered from alternating sides
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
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
      {/* Subtle section separator at top */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '10%',
        right: '10%',
        height: 1,
        background: 'linear-gradient(to right, transparent, rgba(168,85,247,0.18), transparent)',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Label */}
        <p className="lm-label" style={{ marginBottom: '1.1rem' }}>The Problem</p>

        {/* Heading */}
        <h2
          ref={headingRef}
          className="lm-heading"
          style={{ maxWidth: 640, marginBottom: 'clamp(4rem, 8vw, 7rem)', opacity: 0 }}
        >
          Documents are written<br />
          for lawyers.{' '}
          <span className="lm-accent">Not for you.</span>
        </h2>

        {/* Pain point rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(1.2rem, 2.5vw, 1.8rem)' }}>
          {PAIN_POINTS.map((item, i) => (
            <article
              key={i}
              ref={el => (itemRefs.current[i] = el)}
              className="glass glass-hover"
              style={{
                display: 'grid',
                gridTemplateColumns: 'auto 1fr auto',
                gap: 'clamp(1.5rem, 3vw, 3.5rem)',
                alignItems: 'center',
                padding: 'clamp(1.5rem, 2.5vw, 2.2rem) clamp(1.5rem, 3vw, 2.8rem)',
                borderRadius: '1.1rem',
                opacity: 0,
                cursor: 'default',
              }}
            >
              {/* Row number */}
              <span style={{
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                fontWeight: 200,
                color: 'var(--accent)',
                opacity: 0.22,
                lineHeight: 1,
                letterSpacing: '-0.02em',
                flexShrink: 0,
              }}>
                {item.num}
              </span>

              {/* Text content */}
              <div>
                <h3 style={{
                  fontSize: 'clamp(0.95rem, 1.5vw, 1.22rem)',
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                  marginBottom: '0.55rem',
                  color: 'var(--text-primary)',
                }}>
                  {item.headline}
                </h3>
                <p style={{
                  fontSize: 'clamp(0.78rem, 1.05vw, 0.88rem)',
                  color: 'var(--text-muted)',
                  lineHeight: 1.75,
                  maxWidth: 480,
                }}>
                  {item.body}
                </p>
              </div>

              {/* Stat */}
              <div style={{ textAlign: 'right', flexShrink: 0, minWidth: 110 }}>
                <div style={{
                  fontSize: 'clamp(1.5rem, 2.6vw, 2.3rem)',
                  fontWeight: 200,
                  letterSpacing: '-0.025em',
                  lineHeight: 1,
                  color: 'var(--text-primary)',
                }}>
                  {item.stat}
                </div>
                <div style={{
                  fontSize: '0.66rem',
                  color: 'var(--text-muted)',
                  maxWidth: 130,
                  marginTop: '0.35rem',
                  lineHeight: 1.45,
                  textAlign: 'right',
                }}>
                  {item.statNote}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
