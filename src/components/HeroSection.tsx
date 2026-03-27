"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

function Particle({ index }: { index: number }) {
  const style = {
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 6}s`,
    animationDuration: `${4 + Math.random() * 4}s`,
    opacity: 0.2 + Math.random() * 0.4,
    width: `${1 + Math.random() * 2}px`,
    height: `${1 + Math.random() * 2}px`,
  };

  return <div key={index} className="particle" style={style} />;
}

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f] via-[#1a100a] to-[#0f0f0f]" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "url(/parchment-texture.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          mixBlendMode: "overlay",
        }}
      />

      {/* Radial gold glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(ellipse,rgba(212,175,55,0.08)_0%,transparent_70%)]" />
      </div>

      {/* Floating particles */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 20 }, (_, i) => (
            <Particle key={i} index={i} />
          ))}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Portrait */}
        <div
          className={`mb-8 flex justify-center transition-all duration-1000 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="portrait-frame animate-glow-pulse">
            <Image
              src="/knight-portrait.png"
              alt="Sir Efe Eski — Knight Portrait"
              width={180}
              height={180}
              className="object-cover grayscale-[20%] contrast-110"
              style={{ width: 180, height: 180 }}
              priority
            />
          </div>
        </div>

        {/* Title ornament above */}
        <div
          className={`flex items-center justify-center gap-4 mb-4 transition-all duration-1000 delay-200 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="block w-16 h-[1px] bg-gradient-to-r from-transparent to-[rgba(212,175,55,0.5)]" />
          <span className="text-[#d4af37] text-xs tracking-[0.3em] font-[var(--font-cinzel)] uppercase">
            Knight of the Realm
          </span>
          <span className="block w-16 h-[1px] bg-gradient-to-l from-transparent to-[rgba(212,175,55,0.5)]" />
        </div>

        {/* Name */}
        <h1
          className={`font-[var(--font-cinzel-decorative)] text-4xl md:text-6xl lg:text-7xl tracking-[0.08em] mb-6 transition-all duration-1000 delay-300 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="gold-shimmer">Sir Efe Eski</span>
        </h1>

        {/* Tagline */}
        <p
          className={`font-[var(--font-cinzel)] text-[#c4a265] text-base md:text-xl tracking-[0.12em] mb-2 transition-all duration-1000 delay-500 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          Walker of Shadows, Guardian of Light
        </p>
        <p
          className={`text-[#8a7a65] text-sm md:text-base italic max-w-lg mx-auto mb-10 transition-all duration-1000 delay-600 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          &ldquo;True strength lies not in the battlefield alone, but in the
          courage to remain human.&rdquo;
        </p>

        {/* CTA */}
        <div
          className={`transition-all duration-1000 delay-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <a href="#chronicle" className="medieval-btn" id="cta-enter-realm">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            Read My Chronicle
          </a>
        </div>

        {/* Scroll hint */}
        <div
          className={`mt-16 transition-all duration-1000 delay-1000 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="flex flex-col items-center gap-2 text-[#8a7a65]"
            style={{ animation: "scroll-hint 2s ease-in-out infinite" }}
          >
            <span className="text-[10px] tracking-[0.2em] font-[var(--font-cinzel)] uppercase">
              Scroll
            </span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0f0f0f] to-transparent" />
    </section>
  );
}
