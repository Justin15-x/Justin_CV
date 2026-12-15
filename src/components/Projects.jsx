import React, { useEffect, useState } from 'react';

function Projects() {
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
    const el = document.getElementById('proyectos');
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const proyectos = [
    {
      id: 'dental-pro',
      titulo: 'DENTAL PRO',
      descripcion: 'Sistema Full-Stack de gestión para clínicas dentales. Incluye manejo de expedientes de pacientes, programación de citas, autenticación mediante JWT.',
      tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Tailwind'],
      tipo: 'FULL-STACK',
      color: 'var(--color-accent)',
    },
    {
      id: 'el-naufrago',
      titulo: 'EL NÁUFRAGO',
      descripcion: 'Aplicación web en tiempo real con módulos de gestión de base de datos independientes para flujos de meseros, cocina y barra.',
      tech: ['React', 'Socket.io', 'Node.js', 'MongoDB', 'TypeScript'],
      tipo: 'REAL-TIME',
      color: 'var(--color-secondary)',
    },
    {
      id: 'adoratrices',
      titulo: 'ADORATRICES VET RECORDS HUB',
      descripcion: 'Sistema de gestión de inventario e historial clínico veterinario implementando el patrón de diseño Repository.',
      tech: ['Java', 'Spring Boot', 'MySQL', 'Repository Pattern', 'Docker'],
      tipo: 'ENTERPRISE',
      color: 'var(--color-accent)',
    },
  ];

  return (
    <section id="proyectos" className="mb-16">
      <div className="flex items-center gap-4 mb-10 fade-in-up" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}>
        <span className="text-xs font-mono text-[var(--color-accent)] uppercase tracking-widest">03.</span>
        <span className="h-px w-24 bg-gradient-to-r from-[var(--color-accent)] to-transparent" />
      </div>

      <h2 className="section-title text-2xl md:text-3xl font-bold uppercase tracking-wider relative inline-block text-[var(--color-fg)] mb-10" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}>
        PROYECTOS DESTACADOS
      </h2>

      <div className="space-y-6">
        {proyectos.map((proyecto, i) => (
          <article
            key={proyecto.id}
            className="card group relative overflow-hidden"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: `${300 + i * 100}ms`,
              borderColor: `color-mix(in srgb, ${proyecto.color} 30%, transparent)`,
            }}
          >
            {/* Left accent bar */}
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b" style={{ background: `linear-gradient(180deg, ${proyecto.color}, ${proyecto.color}80)` }} />

            <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-2.5 py-1 text-xs font-mono uppercase tracking-wider rounded-full border text-[var(--color-bg)]" style={{ background: proyecto.color, borderColor: proyecto.color }}>
                    {proyecto.tipo}
                  </span>
                  <span className="text-xs font-mono text-[var(--color-fg-muted)]">#0{i + 1}</span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-[var(--color-fg)] mb-3 group-hover:text-[var(--color-accent)] transition-colors duration-300">
                  {proyecto.titulo}
                </h3>

                <p className="text-[var(--color-fg-muted)] leading-relaxed mb-4">
                  {proyecto.descripcion}
                </p>

                <div className="flex flex-wrap gap-2">
                  {proyecto.tech.map((tech) => (
                    <span
                      key={tech}
                      className="tag tag-accent font-mono text-xs"
                      style={{ borderColor: proyecto.color, color: proyecto.color, backgroundColor: `${proyecto.color}1A` }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative code snippet preview */}
              <div className="hidden lg:block w-48 h-48 flex-shrink-0 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] p-4 font-mono text-xs leading-relaxed overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-500" style={{ borderColor: `color-mix(in srgb, ${proyecto.color} 50%, transparent)` }}>
                <div className="text-[var(--color-fg-muted)] mb-2">{`// ${proyecto.titulo.toLowerCase().replace(/\s+/g, '-')}.js`}</div>
                <div className="text-[var(--color-accent)]">{`export default function ${proyecto.titulo.replace(/\s+/g, '')}()`}</div>
                <div className="text-[var(--color-fg-muted)]">{`{`}</div>
                <div className="ml-4 text-[var(--color-secondary)]">{`return <App />;`}</div>
                <div className="text-[var(--color-fg-muted)]">{`}`}</div>
              </div>
            </div>

            {/* Corner brackets */}
            <div className="absolute inset-0 pointer-events-none" style={{ borderColor: proyecto.color }}>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;