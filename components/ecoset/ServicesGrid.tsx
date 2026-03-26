'use client';

import Image from 'next/image';
import { ArrowRight, Plus } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Reveal } from '@/components/ecoset/Reveal';
import { SectionHeading } from '@/components/ecoset/SectionHeading';
import { services } from '@/lib/ecoset-data';

const categories = ['Todas', ...Array.from(new Set(services.map((service) => service.category)))];

export function ServicesGrid() {
  const [active, setActive] = useState('Todas');
  const [fading, setFading] = useState(false);
  const [indicator, setIndicator] = useState({ width: 0, left: 0 });
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filtered = useMemo(
    () => (active === 'Todas' ? services : services.filter((item) => item.category === active)),
    [active]
  );

  useEffect(() => {
    const activeBtn = buttonRefs.current[active];
    if (!activeBtn) return;
    setIndicator({ width: activeBtn.offsetWidth, left: activeBtn.offsetLeft });
  }, [active]);

  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Servicios"
          title="Soluciones inmobiliarias orientadas a tus objetivos"
          subtitle="Desde valoraciones y legal hasta marketing estrategico e inversion."
        />

        <div className="mt-10 overflow-x-auto">
          <div className="relative inline-flex rounded-full bg-background p-1 layered-shadow">
            <div
              className="absolute inset-y-0 rounded-full bg-brand-primary transition-all duration-300 ease-out"
              style={{
                width: indicator.width,
                left: indicator.left,
                opacity: indicator.width ? 1 : 0
              }}
            />
            {categories.map((category) => (
              <button
                key={category}
                ref={(el) => {
                  buttonRefs.current[category] = el;
                }}
                aria-label={`Filtrar por ${category}`}
                onClick={() => {
                  if (category === active) return;
                  setFading(true);
                  setTimeout(() => {
                    setActive(category);
                    setFading(false);
                  }, 300);
                }}
                className={`relative z-10 rounded-full px-4 py-2 text-xs uppercase tracking-wide transition-all duration-300 ease-out md:px-6 ${
                  active === category ? 'text-white' : 'text-[color:rgba(26,26,26,0.8)]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-10 grid grid-cols-2 gap-4 transition-opacity duration-300 md:grid-cols-4 md:gap-6 ${
            fading ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {filtered.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 80}>
              <article className="group layered-shadow overflow-hidden rounded-3xl bg-[var(--bg-soft)] transition-all duration-300 ease-out hover:scale-[1.02]">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    className="object-cover transition-all duration-300 ease-out group-hover:scale-[1.02]"
                  />
                  {service.badge ? (
                    <span className="absolute left-4 top-4 rounded-full bg-[rgba(44,62,80,0.9)] px-3 py-1 text-[10px] uppercase tracking-wide text-white">
                      {service.badge}
                    </span>
                  ) : null}
                  <button
                    aria-label={`Agregar rapido ${service.name}`}
                    className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-brand-primary px-3 py-2 text-xs text-white opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 translate-y-2"
                  >
                    Agregar
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-wide text-[color:rgba(26,26,26,0.7)]">{service.category}</p>
                  <h3 className="mt-2 font-serif text-xl text-brand-primary">{service.name}</h3>
                  <p className="mt-2 text-sm text-[color:rgba(26,26,26,0.8)]">{service.description}</p>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-[color:rgba(26,26,26,0.8)]">{service.price}</span>
                    <span className="inline-flex items-center gap-1 text-brand-primary">
                      Saber mas
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
