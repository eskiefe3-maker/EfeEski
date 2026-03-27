"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

interface Ability {
  id: string;
  name: string;
  description: string;
  icon: string;
}

interface Art {
  id: string;
  name: string;
  description: string;
  icon: string;
}

const abilities: Ability[] = [
  {
    id: "ability-resilience",
    name: "Resilience",
    description: "Enduring hardship and adapting under the harshest conditions",
    icon: "🛡",
  },
  {
    id: "ability-insight",
    name: "Deep Insight",
    description: "Keen observation and understanding of the human spirit",
    icon: "👁",
  },
  {
    id: "ability-storytelling",
    name: "Command of Words",
    description: "Creating impact and weaving tales through the power of language",
    icon: "📜",
  },
];

const arts: Art[] = [
  {
    id: "art-writing",
    name: "Chronicle Writing",
    description: "Crafting stories and building worlds with words",
    icon: "✒",
  },
  {
    id: "art-design",
    name: "Medieval Aesthetics",
    description: "Art and designs inspired by the ancient age of chivalry",
    icon: "🏰",
  },
  {
    id: "art-empathy",
    name: "Art of Listening",
    description: "Understanding people and discovering diverse perspectives",
    icon: "🕊",
  },
];

function AbilityCard({ ability, index }: { ability: Ability; index: number }) {
  const [ref, isVisible] = useScrollReveal(0.2);

  return (
    <div
      ref={ref}
      id={ability.id}
      className={`parchment-card p-6 md:p-8 group hover:border-[rgba(212,175,55,0.4)] transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {ability.icon}
      </div>
      <h3 className="font-[var(--font-cinzel)] text-[#d4af37] text-base tracking-[0.08em] mb-2 group-hover:text-[#f5d76e] transition-colors">
        {ability.name}
      </h3>
      <p className="text-[#a8956f] text-sm leading-relaxed">
        {ability.description}
      </p>

      {/* Bottom accent line */}
      <div className="mt-5 h-[1px] bg-gradient-to-r from-[rgba(212,175,55,0.3)] to-transparent group-hover:from-[rgba(212,175,55,0.5)] transition-all" />
    </div>
  );
}

function ArtBadge({ art, index }: { art: Art; index: number }) {
  const [ref, isVisible] = useScrollReveal(0.2);

  return (
    <div
      ref={ref}
      id={art.id}
      className={`skill-badge transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      style={{ transitionDelay: `${index * 100 + 300}ms` }}
    >
      <span className="text-lg">{art.icon}</span>
      <div>
        <span className="block text-[#d4af37] text-xs font-[var(--font-cinzel)] tracking-wide">
          {art.name}
        </span>
        <span className="block text-[#8a7a65] text-[11px] mt-0.5">
          {art.description}
        </span>
      </div>
    </div>
  );
}

export default function AbilitiesSection() {
  const [headerRef, headerVisible] = useScrollReveal();

  return (
    <section id="abilities" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f] via-[#12090580] to-[#0f0f0f]" />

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
          <h2>Abilities & Arts</h2>
          <p className="text-[#8a7a65] text-sm tracking-[0.15em] font-[var(--font-cinzel)] uppercase">
            Powers Tempered by Fire, Gifts Nurtured by Heart
          </p>
          <div className="ornament-line">
            <span className="text-[#d4af37] text-lg">👑</span>
          </div>
        </div>

        {/* Abilities grid */}
        <div className="mb-16">
          <h3 className="font-[var(--font-cinzel)] text-[#c4a265] text-sm tracking-[0.2em] uppercase mb-8 text-center">
            ⸻ Abilities ⸻
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {abilities.map((ability, i) => (
              <AbilityCard key={ability.id} ability={ability} index={i} />
            ))}
          </div>
        </div>

        {/* Arts / Hobbies */}
        <div>
          <h3 className="font-[var(--font-cinzel)] text-[#c4a265] text-sm tracking-[0.2em] uppercase mb-8 text-center">
            ⸻ Arts & Crafts ⸻
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {arts.map((art, i) => (
              <ArtBadge key={art.id} art={art} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
