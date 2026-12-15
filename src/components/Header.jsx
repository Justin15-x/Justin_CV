import React, { useEffect, useState } from 'react';

function Header() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section>
      <header id="inicio" className="border-b border-[var(--color-border)] pb-8 mb-12 relative overflow-hidden">
        {/* Decorative corner brackets */}
        <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-[var(--color-accent)]/50 opacity-0 transition-opacity duration-700 delay-300" style={{ opacity: visible ? 1 : 0 }} />
        <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-[var(--color-secondary)]/50 opacity-0 transition-opacity duration-700 delay-300" style={{ opacity: visible ? 1 : 0 }} />
        <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-[var(--color-secondary)]/50 opacity-0 transition-opacity duration-700 delay-300" style={{ opacity: visible ? 1 : 0 }} />
        <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-[var(--color-accent)]/50 opacity-0 transition-opacity duration-700 delay-300" style={{ opacity: visible ? 1 : 0 }} />

        {/* Subtle grid accent lines */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,229,199,0.02)_1px,transparent_1px),linear-gradient(rgba(0,229,199,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" aria-hidden="true" />

        <div className="relative max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6 fade-in-up">
            <span className="text-xs font-mono text-[var(--color-accent)] uppercase tracking-widest">01.</span>
            <span className="h-px w-24 bg-gradient-to-r from-[var(--color-accent)] to-transparent" />
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-fg)] leading-tight tracking-tight fade-in-up stagger-1 text-balance">
            Justin Guadalupe Camarillo Vazquez
          </h1>

          <p className="text-lg md:text-xl text-[var(--color-fg-muted)] mt-4 max-w-2xl fade-in-up stagger-2 font-mono text-sm md:text-base">
            <span className="text-[var(--color-accent)]">FULL-STACK DEVELOPER</span> <span className="text-[var(--color-border-bright)] mx-2">|</span> <span className="text-[var(--color-secondary)]">DATABASE ADMIN</span> <span className="text-[var(--color-border-bright)] mx-2">|</span> <span className="text-[var(--color-accent)]">DEVOPS</span>
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-6 fade-in-up stagger-3">
            <span className="flex items-center gap-2 text-sm text-[var(--color-fg-muted)] font-mono">
              <span className="w-2 h-2 rounded-full bg-[var(--color-secondary)]" />
              Aguascalientes, México
            </span>
            <span className="px-3 py-1 text-xs font-mono uppercase tracking-wider border border-[var(--color-border)] text-[var(--color-fg-muted)] bg-[var(--color-bg-elevated)] rounded-full">
              REMOTE READY
            </span>
            <span className="px-3 py-1 text-xs font-mono uppercase tracking-wider border border-[var(--color-accent)]/50 text-[var(--color-accent)] bg-[rgba(0,229,199,0.05)] rounded-full">
              OPEN TO WORK
            </span>
          </div>

          {/* Terminal-style status line */}
          <div className="mt-8 flex items-center gap-4 fade-in-up stagger-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--color-fg-muted)]">
              <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
              <span>SYSTEM ONLINE</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--color-fg-muted)]">
              <span className="w-2 h-2 rounded-full bg-[var(--color-secondary)]" />
              <span>LAST DEPLOY: <span className="text-[var(--color-fg)]">2026.12.15</span></span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--color-fg-muted)]">
              <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
              <span>VERSION: <span className="text-[var(--color-fg)]">1.0.0</span></span>
            </div>
          </div>
        </div>
      </header>
    </section>
  );
}

export default Header;