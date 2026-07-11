import React, { useState, useEffect } from "react";
import Strands from "../components/Strands";

const LETTERS = "LUMINA".split("");

export default function Hero() {
  const [phase, setPhase] = useState("idle");

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase("strands"), 350),
      setTimeout(() => setPhase("title"), 2100),
      setTimeout(() => setPhase("tagline"), 3300),
      setTimeout(() => setPhase("done"), 4300),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const showStrands = ["strands", "title", "tagline", "done"].includes(phase);
  const showTitle = ["title", "tagline", "done"].includes(phase);
  const showTagline = ["tagline", "done"].includes(phase);
  const showDone = phase === "done";

  return (
    <section
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        minHeight: 600,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* ── Strands wave: full-width glowing horizon above LUMINA ── */}
      <div
        style={{
          width: "100vw",
          height: "clamp(150px, 22vw, 260px)",
          marginBottom: "clamp(-3.5rem, -4vw, -4.5rem)",
          opacity: 0,
          transform: "scaleY(0.08) scaleX(0.32)",
          transformOrigin: "center bottom",
          filter: "blur(18px)",
          pointerEvents: "none",
          animation: showStrands
            ? "lm-strands-in 2.4s cubic-bezier(0.16, 1, 0.3, 1) forwards"
            : "none",
        }}
      >
        <Strands
          colors={["#06b6d4", "#818cf8", "#a855f7", "#ec4899"]}
          count={5}
          speed={0.28}
          amplitude={0.62}
          waviness={0.68}
          thickness={1.05}
          glow={3.1}
          taper={5.8}
          intensity={0.82}
          saturation={1.55}
          opacity={1}
        />
      </div>

      {/* ── LUMINA wordmark ── */}
      <h1
        className="lm-wordmark"
        style={{
          opacity: 0,
          animation: showTitle
            ? "lm-title-in 1.3s cubic-bezier(0.22, 1, 0.36, 1) forwards"
            : "none",
        }}
      >
        {LETTERS.map((ch, i) => (
          <span key={i} style={{ display: "inline-block" }}>
            {ch}
          </span>
        ))}
      </h1>

      {/* ── Thin divider line ── */}
      <div
        style={{
          width: 1,
          height: 28,
          margin: "1.6rem 0 1.1rem",
          background:
            "linear-gradient(to bottom, rgba(168,85,247,0.45), transparent)",
          opacity: 0,
          animation: showTagline ? "lm-fade-in 0.9s ease-out forwards" : "none",
        }}
      />

      {/* ── Tagline ── */}
      <p
        className="lm-tagline"
        style={{
          opacity: 0,
          animation: showTagline
            ? "lm-tagline-in 1.3s cubic-bezier(0.22, 1, 0.36, 1) forwards"
            : "none",
        }}
      >
        Illuminate the Future
      </p>

      {/* ── Scroll indicator ── */}
      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.55rem",
          opacity: 0,
          animation: showDone
            ? "lm-fade-in 1.1s ease-out 0.4s forwards"
            : "none",
        }}
      >
        <span
          style={{
            fontSize: "0.55rem",
            letterSpacing: "0.35em",
            paddingLeft: "0.35em",
            color: "rgba(200, 185, 225, 0.3)",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: 1,
            height: 44,
            background:
              "linear-gradient(to bottom, rgba(168,85,247,0.55), transparent)",
            animation: "lm-scroll-pulse 2.6s ease-in-out infinite",
          }}
        />
      </div>
    </section>
  );
}
