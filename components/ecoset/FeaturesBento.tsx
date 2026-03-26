import Image from 'next/image';
import { BriefcaseBusiness, Building, House, KeySquare, Landmark, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/ecoset/Reveal';
import { SectionHeading } from '@/components/ecoset/SectionHeading';

const featureCards = [
  {
    title: 'Compra con confianza',
    description: 'Te guiamos en cada paso para comprar tu propiedad ideal.',
    icon: House
  },
  {
    title: 'Vende mas rapido y mejor',
    description: 'Marketing profesional y estrategia de precio para maximizar valor.',
    icon: Building
  },
  {
    title: 'Gestion de alquiler',
    description: 'Soluciones sin friccion para propietarios e inquilinos.',
    icon: KeySquare
  },
  {
    title: 'Oportunidades de inversion',
    description: 'Descubre propiedades con alto potencial en zonas en crecimiento.',
    icon: Landmark
  }
];

const extraCards = [
  {
    icon: ShieldCheck,
    title: 'Asesoria transparente',
    description: 'Cada recomendacion se apoya en datos reales y comunicacion clara.'
  },
  {
    icon: BriefcaseBusiness,
    title: 'Representacion integral',
    description: 'Desde la valoracion hasta la negociacion y coordinacion legal.'
  },
  {
    icon: Building,
    title: 'Especialistas en Garraf',
    description: 'Estrategia local para Sitges, Sant Pere de Ribes y zonas cercanas.'
  },
  {
    icon: House,
    title: 'Seleccion curada de inmuebles',
    description: 'Viviendas alineadas con tu presupuesto, estilo de vida y objetivos.'
  }
];

export function FeaturesBento() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Sobre Ecoset"
          title="Tu partner inmobiliario de confianza"
          subtitle="Te ayudamos a tomar decisiones inmobiliarias con seguridad y claridad."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-4 md:grid-rows-[300px_300px]">
          <Reveal delay={0} className="group relative overflow-hidden rounded-3xl md:col-span-2 md:row-span-2">
            <Image
              src="https://images.unsplash.com/photo-1505692952047-1a78307da8f2?auto=format&fit=crop&w=1800&q=80"
              alt="Coastal property terrace view"
              fill
              className="object-cover transition-all duration-300 ease-out group-hover:scale-[1.02]"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-3xl bg-[rgba(255,255,255,0.82)] p-6 backdrop-blur-sm layered-shadow">
              <h3 className="font-serif text-2xl text-brand-primary">Tu partner inmobiliario de confianza</h3>
              <p className="mt-2 text-[color:rgba(26,26,26,0.8)]">
                Te ayudamos a tomar la mejor decision inmobiliaria.
              </p>
            </div>
          </Reveal>

          {featureCards.slice(0, 2).map((card, idx) => (
            <Reveal
              key={card.title}
              delay={80 + idx * 80}
              className="group relative overflow-hidden rounded-3xl"
            >
              <Image
                src={
                  idx === 0
                    ? 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80'
                    : 'https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?auto=format&fit=crop&w=1200&q=80'
                }
                alt={card.title}
                fill
                className="object-cover transition-all duration-300 ease-out group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,26,26,0.65)] to-transparent" />
              <div className="absolute inset-x-5 bottom-5 text-white">
                <h3 className="font-serif text-2xl text-balance">{card.title}</h3>
                <p className="mt-2 text-sm text-[rgba(255,255,255,0.85)]">{card.description}</p>
              </div>
            </Reveal>
          ))}

          {featureCards.slice(2).map((card, idx) => (
            <Reveal
              key={card.title}
              delay={240 + idx * 80}
              className="layered-shadow rounded-3xl bg-[var(--bg-soft)] p-8 transition-all duration-300 ease-out hover:scale-[1.02]"
            >
              <card.icon className="h-7 w-7 text-brand-primary" />
              <h3 className="mt-4 font-serif text-2xl text-brand-primary">{card.title}</h3>
              <p className="mt-3 text-[color:rgba(26,26,26,0.8)]">{card.description}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal className="group relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1400&q=80"
              alt="Mediterranean interior"
              fill
              className="object-cover transition-all duration-300 ease-out group-hover:scale-[1.02]"
            />
          </Reveal>

          <div>
            <SectionHeading
              label="Por que Ecoset"
              title="Apoyo estrategico en cada etapa"
              subtitle="Desde primeros compradores hasta inversores expertos, adaptamos cada estrategia a tus objetivos."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {extraCards.map((card, idx) => (
                <Reveal
                  key={card.title}
                  delay={idx * 80}
                  className="layered-shadow rounded-3xl bg-[var(--bg-soft)] p-5 transition-all duration-300 ease-out hover:scale-[1.02]"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(44,62,80,0.1)]">
                    <card.icon className="h-5 w-5 text-brand-primary" />
                  </span>
                  <h3 className="mt-3 font-serif text-xl text-brand-primary">{card.title}</h3>
                  <p className="mt-2 text-sm text-[color:rgba(26,26,26,0.8)]">{card.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
