"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function ChronicleSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="chronicle" className="relative py-24 md:py-32">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f] via-[#12090580] to-[#0f0f0f]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Section heading */}
        <div className="section-ornament">
          <h2>The Chronicle</h2>
          <p className="text-[#8a7a65] text-sm tracking-[0.15em] font-[var(--font-cinzel)] uppercase">
            A Legend Written in Iron and Spirit
          </p>
          <div className="ornament-line">
            <span className="text-[#d4af37] text-lg">⚜</span>
          </div>
        </div>

        {/* Chronicle content */}
        <div
          ref={ref}
          className={`parchment-card p-8 md:p-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="space-y-6 text-[#c4a265] leading-[1.9] text-base md:text-lg font-[var(--font-body)]">
            <p>
              <span className="text-[#d4af37] font-[var(--font-cinzel)] text-2xl md:text-3xl float-left mr-3 mt-1 leading-none">
                I
              </span>
              am Efe, the one who walks upon the shadow in the Middle Lands.
              Time has forged me like iron; pain has tempered my soul in fire.
              Many wounds have I received, many times have I fallen to the
              ground... yet each time I rose again — sharper, more resilient than
              before.
            </p>

            <div className="medieval-divider">
              <span className="text-[#d4af37]/40 text-xs">✦</span>
            </div>

            <p>
              Now I possess the strength to protect not only myself, but all
              those who stand behind me. My blade descends only upon the enemy;
              my heart never retreats from mercy.
            </p>

            <p>
              Fate may have dragged me into this armor... but know this: beneath
              this steel lies one who listens, who understands, and who refuses
              to judge.
            </p>

            <div className="medieval-divider">
              <span className="text-[#d4af37]/40 text-xs">✦</span>
            </div>

            <p className="italic text-[#a8956f]">
              For true strength is hidden not only in the battlefield, but in
              the courage to remain human. I endure every storm, I walk into
              every darkness without flinching. And I know... no matter how
              thorny my path may be, in the end I shall reach a bright future —
              one built by my own hands.
            </p>
          </div>

          {/* Decorative corners */}
          <div className="absolute top-2 left-2 w-6 h-6 border-t border-l border-[rgba(212,175,55,0.3)]" />
          <div className="absolute top-2 right-2 w-6 h-6 border-t border-r border-[rgba(212,175,55,0.3)]" />
          <div className="absolute bottom-2 left-2 w-6 h-6 border-b border-l border-[rgba(212,175,55,0.3)]" />
          <div className="absolute bottom-2 right-2 w-6 h-6 border-b border-r border-[rgba(212,175,55,0.3)]" />
        </div>
      </div>
    </section>
  );
}
