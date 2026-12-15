import React, { useEffect, useState } from 'react';

function Map() {
  const [visible, setVisible] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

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
    const el = document.getElementById('ubicacion');
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="ubicacion" className="mb-16">
      <div className="flex items-center gap-4 mb-10 fade-in-up" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}>
        <span className="text-xs font-mono text-[var(--color-accent)] uppercase tracking-widest">05.</span>
        <span className="h-px w-24 bg-gradient-to-r from-[var(--color-accent)] to-transparent" />
      </div>

      <h2 className="section-title text-2xl md:text-3xl font-bold uppercase tracking-wider relative inline-block text-[var(--color-fg)] mb-10" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}>
        UBICACIÓN
      </h2>

      <div className="card relative overflow-hidden group" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}>
        {/* Decorative top bar */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-secondary)]" />

        <div className="flex flex-col md:flex-row gap-8">
          {/* Map container */}
          <div className="flex-1 min-h-[320md:h-96] relative rounded-xl overflow-hidden bg-[var(--color-bg)] border border-[var(--color-border)]">
            <div className="absolute inset-0 flex items-center justify-center text-[var(--color-fg-muted)] font-mono text-sm" style={{ opacity: mapLoaded ? 0 : 1, pointerEvents: mapLoaded ? 'none' : 'auto' }}>
              <div className="text-center space-y-2">
                <div className="w-8 h-8 border-2 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin mx-auto" />
                <span>CARGANDO MAPA...</span>
              </div>
            </div>

            <iframe
              title="Mapa de Aguascalientes"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) contrast(1.2) brightness(0.9)' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Aguascalientes,%20Mexico&t=&z=12&ie=UTF8&iwloc=&output=embed"
              onLoad={() => setMapLoaded(true)}
              className="transition-opacity duration-500"
            ></iframe>

            {/* Map overlay with coordinates */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-4 bg-[var(--color-bg)]/90 backdrop-blur-sm rounded-xl border border-[var(--color-border)]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-mono text-[var(--color-bg)] text-sm" style={{ background: 'linear-gradient(135deg, var(--color-accent), var(--color-secondary))' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-mono text-[var(--color-fg-muted)] uppercase tracking-wider">COORDENADAS</p>
                  <p className="text-sm font-mono text-[var(--color-fg)]">21.8853° N, 102.2916° W</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--color-fg-muted)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-secondary)]" />
                  <span>AGUASCALIENTES, MX</span>
                </div>
                <a
                  href="https://maps.google.com/maps?q=Aguascalientes,%20Mexico"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded-full border border-[var(--color-accent)]/50 text-[var(--color-accent)] bg-[rgba(0,229,199,0.1)] hover:bg-[var(--color-accent)] hover:text-[var(--color-bg)] transition-all duration-200"
                >
                  ABRIR EN MAPS
                </a>
              </div>
            </div>
          </div>

          {/* Info panel */}
          <div className="w-full md:w-72 flex-shrink-0">
            <div className="space-y-6">
              <div className="p-4 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center font-mono text-[var(--color-bg)]" style={{ background: 'linear-gradient(135deg, var(--color-accent), var(--color-secondary))' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-mono text-[var(--color-fg-muted)] uppercase tracking-wider">UBICACIÓN ACTUAL</p>
                    <p className="text-sm font-semibold text-[var(--color-fg)]">Aguascalientes, México</p>
                  </div>
                </div>
                <div className="pt-3 border-t border-[var(--color-border)]">
                  <p className="text-sm text-[var(--color-fg-muted)] leading-relaxed">
                    Disponible para trabajo remoto mundial. Zona horaria: <span className="text-[var(--color-accent)] font-mono">UTC-6 (CST)</span>
                  </p>
                </div>
              </div>

              <div className="p-4 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center font-mono text-[var(--color-bg)]" style={{ background: 'linear-gradient(135deg, var(--color-secondary), var(--color-secondary-dim))' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-mono text-[var(--color-fg-muted)] uppercase tracking-wider">DISPONIBILIDAD</p>
                    <p className="text-sm font-semibold text-[var(--color-secondary)]">INMEDIATA</p>
                  </div>
                </div>
                <div className="pt-3 border-t border-[var(--color-border)]">
                  <div className="flex items-center gap-2 text-sm text-[var(--color-fg-muted)]">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-secondary)] animate-pulse" />
                    <span>Open to relocation</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center font-mono text-[var(--color-bg)]" style={{ background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-dim))' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-mono text-[var(--color-fg-muted)] uppercase tracking-wider">CONTACTO DIRECTO</p>
                    <p className="text-sm font-semibold text-[var(--color-accent)]">justincamarillo93@gmail.com</p>
                  </div>
                </div>
                <div className="pt-3 border-t border-[var(--color-border)] flex gap-2">
                  <a
                    href="mailto:justincamarillo93@gmail.com?subject=Oportunidad%20Laboral%20-%20CV&body=Hola%20Justin,%20me%20gustó%20tu%20perfil%20y%20me%20gustaría..."
                    className="flex-1 text-center px-3 py-2 text-xs font-mono uppercase tracking-wider rounded-lg border border-[var(--color-accent)]/50 text-[var(--color-accent)] bg-[rgba(0,229,199,0.1)] hover:bg-[var(--color-accent)] hover:text-[var(--color-bg)] transition-all duration-200"
                  >
                    EMAIL
                  </a>
                  <a
                    href="https://www.linkedin.com/in/justin-camarillo-0709b1363"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center px-3 py-2 text-xs font-mono uppercase tracking-wider rounded-lg border border-[var(--color-secondary)]/50 text-[var(--color-secondary)] bg-[rgba(200,255,0,0.1)] hover:bg-[var(--color-secondary)] hover:text-[var(--color-bg)] transition-all duration-200"
                  >
                    LINKEDIN
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Corner brackets */}
        <div className="absolute inset-0 pointer-events-none border-[var(--color-accent)]/50">
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>
    </section>
  );
}

export default Map;