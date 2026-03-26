import Link from 'next/link';
import { ArrowRight, ChartNoAxesCombined, Handshake, Home } from 'lucide-react';
import { Reveal } from '@/components/ecoset/Reveal';

const values = [
  { icon: Home, text: 'Encuentra tu propiedad ideal' },
  { icon: ChartNoAxesCombined, text: 'Asesoria local experta' },
  { icon: Handshake, text: 'Transacciones sin estres' }
];

export function CTABanner() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="relative min-h-[400px] overflow-hidden rounded-3xl">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=2200&q=80)'
            }}
          />
          <div className="absolute inset-0 bg-[rgba(26,26,26,0.45)]" />

          <div className="relative flex min-h-[400px] flex-col justify-between p-8 text-white md:p-12">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[rgba(255,255,255,0.8)]">Contacto</p>
              <h2 className="mt-4 max-w-2xl font-serif text-4xl text-balance md:text-6xl">
                Listo para dar el siguiente paso?
              </h2>
            </div>

            <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="grid gap-3 sm:grid-cols-3">
                {values.map((value) => (
                  <div
                    key={value.text}
                    className="rounded-3xl border border-[rgba(255,255,255,0.25)] bg-[rgba(255,255,255,0.14)] px-4 py-3 backdrop-blur-sm"
                  >
                    <value.icon className="h-4 w-4" />
                    <p className="mt-2 text-sm text-[rgba(255,255,255,0.9)]">{value.text}</p>
                  </div>
                ))}
              </div>

              <Link
                href="#contact"
                aria-label="Contacta hoy"
                className="group inline-flex items-center gap-2 self-start rounded-full bg-[rgba(255,255,255,0.92)] px-6 py-3 text-sm uppercase tracking-wide text-brand-primary transition-all duration-300 ease-out hover:scale-[1.02]"
              >
                Contacta Hoy
                <ArrowRight className="h-4 w-4 transition-all duration-300 ease-out group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
