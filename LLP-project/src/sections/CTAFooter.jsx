import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Strands from '../components/Strands';

export default function CTAFooter() {
  const sectionRef  = useRef(null);
  const headingRef  = useRef(null);
  const btnWrapRef  = useRef(null);
  const footerRef   = useRef(null);

  /* ── Scroll-triggered reveals ── */
  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 80%', once: true },
        }
      );

      gsap.fromTo(btnWrapRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          delay: 0.2,
          scrollTrigger: { trigger: btnWrapRef.current, start: 'top 85%', once: true },
        }
      );

      gsap.fromTo(footerRef.current,
        { opacity: 0 },
        {
          opacity: 1, duration: 0.8, ease: 'power2.out',
          delay: 0.4,
          scrollTrigger: { trigger: footerRef.current, start: 'top 90%', once: true },
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ── Magnetic button ── */
  const onMouseMove = (e) => {
    if (!btnWrapRef.current) return;
    const rect = btnWrapRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width  / 2) * 0.38;
    const y = (e.clientY - rect.top  - rect.height / 2) * 0.38;
    gsap.to(btnWrapRef.current, { x, y, duration: 0.55, ease: 'power2.out' });
  };

  const onMouseLeave = () => {
    gsap.to(btnWrapRef.current, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)' });
  };

  return (
    <footer
      ref={sectionRef}
      id="cta"
      style={{
        position: 'relative',
        overflow: 'hidden',
        paddingBottom: 'clamp(3rem, 6vw, 5rem)',
      }}
    >
      {/* Top separator */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '10%',
        right: '10%',
        height: 1,
        background: 'linear-gradient(to right, transparent, rgba(168,85,247,0.18), transparent)',
      }} />

      {/* ── Strands echo — muted horizon ── */}
      <div
        style={{
          width: '100%',
          height: 'clamp(100px, 14vw, 175px)',
          marginBottom: '-1.5rem',
          opacity: 0.5,
          pointerEvents: 'none',
        }}
      >
        <Strands
          colors={['#7c3aed', '#6d28d9', '#818cf8', '#a855f7']}
          count={3}
          speed={0.18}
          amplitude={0.42}
          waviness={0.52}
          thickness={0.82}
          glow={2.4}
          taper={6.2}
          intensity={0.62}
          saturation={1.15}
          opacity={0.65}
        />
      </div>

      {/* ── Content ── */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        padding: 'clamp(2rem, 5vw, 4rem) clamp(1.5rem, 9vw, 9rem)',
      }}>

        {/* Heading */}
        <h2
          ref={headingRef}
          style={{
            fontSize: 'clamp(2.2rem, 5.5vw, 4rem)',
            fontWeight: 200,
            letterSpacing: '-0.015em',
            lineHeight: 1.18,
            marginBottom: '2.8rem',
            opacity: 0,
          }}
        >
          Your documents.{' '}
          <span style={{ color: 'var(--accent)', opacity: 0.88 }}>
            Finally understood.
          </span>
        </h2>

        {/* Magnetic button wrapper */}
        <div
          ref={btnWrapRef}
          style={{ display: 'inline-block', opacity: 0, willChange: 'transform' }}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
        >
          <button className="lm-btn cursor-target">
            Start for Free
            <span style={{ fontSize: '1rem', opacity: 0.65 }}>→</span>
          </button>
        </div>

        {/* Footer meta */}
        <div
          ref={footerRef}
          style={{
            marginTop: '4.5rem',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '1.8rem',
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
            opacity: 0,
          }}
        >
          <span>© 2024 Lumina</span>
          {['Privacy', 'Terms', 'Contact'].map(l => (
            <a key={l} href="#" style={{
              color: 'inherit',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'rgba(242,238,252,0.75)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
