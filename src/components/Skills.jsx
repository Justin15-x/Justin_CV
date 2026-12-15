import React, { useEffect, useState } from 'react';

function Skills() {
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
    const el = document.getElementById('tecnologias');
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const categorias = [
    {
      id: 'frontend',
      titulo: 'FRONTEND',
      color: 'var(--color-accent)',
      colorDim: 'var(--color-accent-dim)',
      icono: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
        </svg>
      ),
      items: [
        'React & JavaScript',
        'Ionic Framework',
        'Tailwind CSS',
        'TypeScript',
        'Responsive Design',
      ],
    },
    {
      id: 'backend',
      titulo: 'BACKEND & BASE DE DATOS',
      color: 'var(--color-secondary)',
      colorDim: 'var(--color-secondary-dim)',
      icono: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
          <path d="M6 6h12v12H6z" />
          <path d="M10 6v12" />
          <path d="M14 6v12" />
          <path d="M6 10h12" />
          <path d="M6 14h12" />
        </svg>
      ),
      items: [
        'Node.js & Express',
        'PHP, Java, TypeScript',
        'PostgreSQL, MySQL, MariaDB',
        'MongoDB & SQL Server',
        'Supabase',
        'REST / GraphQL APIs',
        'Cloud Services (AWS, Vercel)',
        'Adaptable to new languages',
      ],
    },
    {
      id: 'devops',
      titulo: 'DEVOPS & HOSTING',
      color: 'var(--color-accent)',
      colorDim: 'var(--color-accent-dim)',
      icono: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
      items: [
        'Git & GitHub',
        'Vercel / Netlify',
        'CI/CD Pipelines',
        'Docker',
        'Linux Server Admin',
      ],
    },
  ];

  return (
    <section id="tecnologias" className="mb-16">
      <div className="flex items-center gap-4 mb-10 fade-in-up" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}>
        <span className="text-xs font-mono text-[var(--color-accent)] uppercase tracking-widest">02.</span>
        <span className="h-px w-24 bg-gradient-to-r from-[var(--color-accent)] to-transparent" />
      </div>

      <h2 className="section-title text-2xl md:text-3xl font-bold uppercase tracking-wider relative inline-block text-[var(--color-fg)] mb-10" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}>
        TECNOLOGÍAS Y HERRAMIENTAS
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categorias.map((cat, i) => (
          <article
            key={cat.id}
            className="card group relative overflow-hidden"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: `${300 + i * 100}ms`,
              borderColor: `color-mix(in srgb, ${cat.color} 30%, transparent)`,
            }}
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r" style={{ background: `linear-gradient(90deg, ${cat.color}, ${cat.colorDim})` }} />

            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center font-mono text-[var(--color-bg)]" style={{ background: `linear-gradient(135deg, ${cat.color}, ${cat.colorDim})` }}>
                {cat.icono}
              </div>
              <h3 className="font-bold text-lg uppercase tracking-wider text-[var(--color-fg)]" style={{ color: cat.color }}>
                {cat.titulo}
              </h3>
            </div>

            <ul className="space-y-3">
              {cat.items.map((item, idx) => (
                <li key={item} className="flex items-center gap-3 text-[var(--color-fg-muted)] font-mono text-sm group-hover:text-[var(--color-fg)] transition-colors duration-200" style={{ transitionDelay: `${idx * 30}ms` }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: cat.color }} />
                  {item}
                </li>
              ))}
            </ul>

            {/* Corner brackets on hover */}
            <div className="absolute inset-0 pointer-events-none" style={{ borderColor: cat.color }}>
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;