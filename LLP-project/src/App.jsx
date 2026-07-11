import React from 'react';
import BG from './components/BG';
import TargetCursor from './components/Targetcursor';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Problem from './sections/Problem';
import FeatureDemo from './sections/FeatureDemo';
import Trust from './sections/Trust';
import CTAFooter from './sections/CTAFooter';

export default function App() {
  return (
    <div style={{ background: 'var(--bg)', position: 'relative' }}>

      {/* ── Fixed dot field — persists behind every section ── */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <BG
          dotSpacing={17}
          dotRadius={1.25}
          glowColor="#110e1a"
          cursorRadius={430}
          bulgeStrength={52}
          glowRadius={170}
        />
      </div>

      {/* ── Custom target cursor (position:fixed internally) ── */}
      <TargetCursor cursorColor="#a855f7" cursorColorOnTarget="#f3e8ff" />

      {/* ── Floating pill navbar ── */}
      <Navbar />

      {/* ── Landing page sections ── */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        <Hero />
        <Problem />
        <FeatureDemo />
        <Trust />
        <CTAFooter />
      </main>
    </div>
  );
}
