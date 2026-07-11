import React, { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        zIndex: 50,
        display: 'flex',
        justifyContent: 'center',
        paddingTop: '1.25rem',
        pointerEvents: 'none',
      }}
    >
      <nav
        style={{
          pointerEvents: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '2rem',
          padding: '0.6rem 1.5rem',
          background: scrolled
            ? 'rgba(9, 7, 15, 0.82)'
            : 'rgba(9, 7, 15, 0.38)',
          border: '1px solid rgba(255, 255, 255, 0.07)',
          borderRadius: '100px',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          boxShadow: scrolled
            ? '0 8px 48px rgba(0, 0, 0, 0.45)'
            : '0 4px 24px rgba(0, 0, 0, 0.2)',
          transition: 'background 0.45s ease, box-shadow 0.45s ease',
        }}
      >
        {/* Wordmark */}
        <span style={{
          fontSize: '0.76rem',
          fontWeight: 500,
          letterSpacing: '0.32em',
          paddingLeft: '0.32em',
          color: 'rgba(242, 238, 252, 0.88)',
          fontFamily: 'var(--font)',
        }}>
          LUMINA
        </span>

        {/* Separator */}
        <div style={{ width: 1, height: 14, background: 'rgba(255,255,255,0.09)', flexShrink: 0 }} />

        {/* Nav links */}
        {['Product', 'Trust', 'Docs'].map(label => (
          <NavLink key={label}>{label}</NavLink>
        ))}

        {/* CTA pill */}
        <a
          href="#cta"
          className="cursor-target"
          style={{
            fontSize: '0.73rem',
            fontWeight: 500,
            padding: '0.38rem 1.1rem',
            background: 'rgba(168, 85, 247, 0.14)',
            border: '1px solid rgba(168, 85, 247, 0.28)',
            borderRadius: '100px',
            color: 'rgba(242, 238, 252, 0.9)',
            textDecoration: 'none',
            transition: 'background 0.25s, border-color 0.25s',
            fontFamily: 'var(--font)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(168,85,247,0.24)';
            e.currentTarget.style.borderColor = 'rgba(168,85,247,0.52)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(168,85,247,0.14)';
            e.currentTarget.style.borderColor = 'rgba(168,85,247,0.28)';
          }}
        >
          Get Access
        </a>
      </nav>
    </header>
  );
}

function NavLink({ children }) {
  return (
    <a
      href="#"
      className="cursor-target"
      style={{
        fontSize: '0.75rem',
        color: 'rgba(200, 185, 225, 0.48)',
        textDecoration: 'none',
        transition: 'color 0.2s',
        fontFamily: 'var(--font)',
      }}
      onMouseEnter={e => (e.currentTarget.style.color = 'rgba(242, 238, 252, 0.9)')}
      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(200, 185, 225, 0.48)')}
    >
      {children}
    </a>
  );
}
