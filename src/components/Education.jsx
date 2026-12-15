import React, { useEffect, useState } from 'react';

function Education() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    const el = document.getElementById('educacion');
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="educacion" className="mb-16">
      <div className="flex items-center gap-4 mb-10 fade-in-up" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}>
        <span className="text-xs font-mono text-[var(--color-accent)] uppercase tracking-widest">04.</span>
        <span className="h-px w-24 bg-gradient-to-r from-[var(--color-accent)] to-transparent" />
      </div>

      <h2 className="section-title text-2xl md:text-3xl font-bold uppercase tracking-wider relative inline-block text-[var(--color-fg)] mb-10" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}>
        EDUCACIÓN
      </h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[var(--color-accent)] to-[var(--color-secondary)]" />

        <div className="pl-20 relative" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}>
          <article className="card relative -ml-8 group">
            {/* Timeline dot */}
            <div className="absolute left-[-44px] top-6 w-8 h-8 rounded-full border-4 flex items-center justify-center" style={{ borderColor: 'var(--color-accent)', backgroundColor: 'var(--color-bg)' }}>
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-accent)' }} />
            </div>

            <div className="flex items-center gap-3 mb-3">
              <span className="px-2.5 py-1 text-xs font-mono uppercase tracking-wider rounded-full border border-[var(--color-accent)]/50 text-[var(--color-accent)] bg-[rgba(0,229,199,0.1)]">
                UNIVERSIDAD
              </span>
              <span className="text-xs font-mono text-[var(--color-fg-muted)]">2020 — 2024</span>
            </div>

            <h3 className="text-lg md:text-xl font-bold text-[var(--color-fg)] mb-1">
              Universidad Tecnológica de Aguascalientes
            </h3>

            <p className="text-[var(--color-fg-muted)] font-mono text-sm">
              Ingeniería en Desarrollo y Gestión de Software
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="tag tag-accent">Algoritmos & Estructuras</span>
              <span className="tag tag-accent">Bases de Datos</span>
              <span className="tag tag-accent">Ingeniería de Software</span>
              <span className="tag tag-accent">Arquitectura de Sistemas</span>
              <span className="tag tag-secondary">DevOps & Cloud</span>
              <span className="tag tag-secondary">Testing & QA</span>
            </div>

            {/* Corner brackets on card */}
            <div className="absolute inset-0 pointer-events-none border-[var(--color-accent)]/50">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Education;