"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

interface Trial {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

const trials: Trial[] = [
  {
    id: "trial-1",
    title: "The Trial of Solitude",
    subtitle: "Standing Alone Against the Dark",
    description:
      "I stood alone, resolute. Against the darkness that descended upon me, against the evils that cornered me — I did not retreat a single step. Even as storms raged, I never turned my back on life; rather, in the midst of every blow, I fought to remain true to myself.",
    icon: "🛡",
  },
  {
    id: "trial-2",
    title: "The Battle Within",
    subtitle: "Preserving One's Essence",
    description:
      "For the fiercest battle is the struggle to protect one's own essence. Many arenas have I seen, many clashes have I entered. While my blade struck at the enemy, my mind always kept its balance.",
    icon: "⚔",
  },
  {
    id: "trial-3",
    title: "The Revelation",
    subtitle: "Understanding True Strength",
    description:
      "Every victory taught me this: what makes a person strong is not merely fighting, but knowing what one fights for. And I understood... I was never truly alone. For the will I carry within is mightier than any army.",
    icon: "👑",
  },
];

function TrialCard({
  trial,
  index,
  isLeft,
}: {
  trial: Trial;
  index: number;
  isLeft: boolean;
}) {
  const [ref, isVisible] = useScrollReveal(0.2);

  return (
    <div
      ref={ref}
      className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-12 ${
        isLeft ? "" : "md:flex-row-reverse"
      }`}
    >
      {/* Timeline dot */}
      <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 z-10">
        <div
          className={`w-10 h-10 rounded-full border-2 border-[rgba(212,175,55,0.5)] bg-[#1a100a] flex items-center justify-center text-sm transition-all duration-700 ${
            isVisible
              ? "opacity-100 scale-100"
              : "opacity-0 scale-50"
          }`}
          style={{ transitionDelay: `${index * 200}ms` }}
        >
          {trial.icon}
        </div>
      </div>

      {/* Card */}
      <div
        className={`w-full md:w-[calc(50%-3rem)] ml-16 md:ml-0 transition-all duration-800 ${
          isVisible
            ? "opacity-100 translate-x-0"
            : isLeft
            ? "opacity-0 -translate-x-8"
            : "opacity-0 translate-x-8"
        }`}
        style={{ transitionDelay: `${index * 200 + 100}ms` }}
      >
        <div className="parchment-card p-6 md:p-8 hover:border-[rgba(212,175,55,0.4)] transition-all duration-500 group">
          <span className="text-[#d4af37]/60 text-xs tracking-[0.2em] font-[var(--font-cinzel)] uppercase block mb-2">
            Chapter {index + 1}
          </span>
          <h3 className="font-[var(--font-cinzel)] text-[#d4af37] text-lg md:text-xl mb-1 tracking-wide group-hover:text-[#f5d76e] transition-colors">
            {trial.title}
          </h3>
          <p className="text-[#8a7a65] text-xs font-[var(--font-cinzel)] tracking-[0.1em] mb-4 uppercase">
            {trial.subtitle}
          </p>
          <p className="text-[#c4a265] leading-[1.8] text-sm md:text-base">
            {trial.description}
          </p>

          {/* Bottom ornament */}
          <div className="mt-6 flex items-center gap-3">
            <span className="block flex-1 h-[1px] bg-gradient-to-r from-[rgba(212,175,55,0.3)] to-transparent" />
            <span className="text-[#d4af37]/30 text-xs">✦</span>
          </div>
        </div>
      </div>

      {/* Spacer for opposite side */}
      <div className="hidden md:block md:w-[calc(50%-3rem)]" />
    </div>
  );
}

export default function BattlesSection() {
  const [headerRef, headerVisible] = useScrollReveal();

  return (
    <section id="battles" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f] via-[#0d0805] to-[#0f0f0f]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Section heading */}
        <div
          ref={headerRef}
          className={`section-ornament transition-all duration-1000 ${
            headerVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <h2>Battles & Journeys</h2>
          <p className="text-[#8a7a65] text-sm tracking-[0.15em] font-[var(--font-cinzel)] uppercase">
            Trials That Forged the Knight
          </p>
          <div className="ornament-line">
            <span className="text-[#d4af37] text-lg">⚔</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative mt-12">
          <div className="timeline-line" />

          <div className="space-y-12 md:space-y-16">
            {trials.map((trial, i) => (
              <TrialCard
                key={trial.id}
                trial={trial}
                index={i}
                isLeft={i % 2 === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
