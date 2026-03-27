"use client";

export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-[rgba(212,175,55,0.1)]">
      <div className="absolute inset-0 bg-gradient-to-t from-[#080503] to-[#0f0f0f]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Ornament */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="block w-12 h-[1px] bg-gradient-to-r from-transparent to-[rgba(212,175,55,0.3)]" />
          <span className="text-[#d4af37]/60 text-sm">⚜</span>
          <span className="block w-12 h-[1px] bg-gradient-to-l from-transparent to-[rgba(212,175,55,0.3)]" />
        </div>

        <p className="font-[var(--font-cinzel)] text-[#8a7a65] text-xs tracking-[0.15em] uppercase">
          Forged in the fires of perseverance
        </p>
        <p className="text-[#5a4a35] text-xs mt-2 tracking-wider">
          &copy; {new Date().getFullYear()} &middot; Sir Efe Eski &middot; All
          scrolls reserved
        </p>
      </div>
    </footer>
  );
}
