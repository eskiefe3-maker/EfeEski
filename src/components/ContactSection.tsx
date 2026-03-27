"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState } from "react";

export default function ContactSection() {
  const [headerRef, headerVisible] = useScrollReveal();
  const [formRef, formVisible] = useScrollReveal(0.1);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="hall" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f] via-[#0d0805] to-[#0f0f0f]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Section heading */}
        <div
          ref={headerRef}
          className={`section-ornament transition-all duration-1000 ${
            headerVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <h2>Messenger&apos;s Hall</h2>
          <p className="text-[#8a7a65] text-sm tracking-[0.15em] font-[var(--font-cinzel)] uppercase">
            Send a Raven, Dispatch a Sealed Letter
          </p>
          <div className="ornament-line">
            <span className="text-[#d4af37] text-lg">🕊</span>
          </div>
        </div>

        <div
          ref={formRef}
          className={`max-w-2xl mx-auto transition-all duration-1000 ${
            formVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="parchment-card p-8 md:p-12">
            {/* Methods */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
              <div className="flex items-center gap-3 text-[#c4a265]">
                <span className="text-xl">🕊</span>
                <div>
                  <span className="block text-[#8a7a65] text-xs font-[var(--font-cinzel)] tracking-wider uppercase">
                    By Raven
                  </span>
                  <span className="text-sm">Carrier pigeon & sealed letters</span>
                </div>
              </div>

              <span className="hidden sm:block text-[#d4af37]/20">|</span>

              <div className="flex items-center gap-3 text-[#c4a265]">
                <span className="text-xl">📜</span>
                <div>
                  <span className="block text-[#8a7a65] text-xs font-[var(--font-cinzel)] tracking-wider uppercase">
                    By Word
                  </span>
                  <span className="text-sm">The right word at the right time</span>
                </div>
              </div>
            </div>

            <div className="medieval-divider mb-8">
              <span className="text-[#d4af37]/40 text-xs">✦</span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[#8a7a65] text-xs font-[var(--font-cinzel)] tracking-[0.15em] uppercase mb-2"
                >
                  Your Name, Traveler
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  className="w-full bg-[rgba(15,15,15,0.6)] border border-[rgba(212,175,55,0.2)] text-[#c4a265] px-4 py-3 text-sm focus:outline-none focus:border-[rgba(212,175,55,0.5)] transition-colors placeholder-[#5a4a35]"
                  placeholder="Sir or Lady..."
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[#8a7a65] text-xs font-[var(--font-cinzel)] tracking-[0.15em] uppercase mb-2"
                >
                  Your Raven&apos;s Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  className="w-full bg-[rgba(15,15,15,0.6)] border border-[rgba(212,175,55,0.2)] text-[#c4a265] px-4 py-3 text-sm focus:outline-none focus:border-[rgba(212,175,55,0.5)] transition-colors placeholder-[#5a4a35]"
                  placeholder="your.mail@realm.com"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[#8a7a65] text-xs font-[var(--font-cinzel)] tracking-[0.15em] uppercase mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  className="w-full bg-[rgba(15,15,15,0.6)] border border-[rgba(212,175,55,0.2)] text-[#c4a265] px-4 py-3 text-sm focus:outline-none focus:border-[rgba(212,175,55,0.5)] transition-colors placeholder-[#5a4a35] resize-none"
                  placeholder="Write your message upon this parchment..."
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  id="contact-submit"
                  className="medieval-btn"
                  disabled={sent}
                >
                  {sent ? (
                    <>
                      <span>✓</span>
                      Raven Dispatched
                    </>
                  ) : (
                    <>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                      </svg>
                      Send the Raven
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Decorative corners */}
            <div className="absolute top-2 left-2 w-6 h-6 border-t border-l border-[rgba(212,175,55,0.3)]" />
            <div className="absolute top-2 right-2 w-6 h-6 border-t border-r border-[rgba(212,175,55,0.3)]" />
            <div className="absolute bottom-2 left-2 w-6 h-6 border-b border-l border-[rgba(212,175,55,0.3)]" />
            <div className="absolute bottom-2 right-2 w-6 h-6 border-b border-r border-[rgba(212,175,55,0.3)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
