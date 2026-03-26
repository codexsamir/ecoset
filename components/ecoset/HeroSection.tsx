import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BlurText } from '@/components/ecoset/BlurText';

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2200&q=80)'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-[rgba(250,250,248,0.6)] to-transparent" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-20 pt-36 lg:px-8">
        <div className="max-w-3xl">
          <BlurText
            delay={200}
            as="p"
            className="mb-6 text-xs uppercase tracking-[0.3em] text-[color:rgba(26,26,26,0.7)]"
          >
            Inmobiliaria Sant Pere de Ribes
          </BlurText>
          <BlurText
            delay={400}
            as="h1"
            className="font-serif text-5xl leading-tight text-brand-primary text-balance md:text-7xl"
          >
            Encuentra tu hogar ideal en Garraf
          </BlurText>
          <BlurText
            delay={600}
            as="p"
            className="mt-6 max-w-2xl text-lg text-[color:rgba(26,26,26,0.8)]"
          >
            Servicios inmobiliarios expertos en Sant Pere de Ribes, Sitges y alrededores.
          </BlurText>
          <BlurText delay={800} className="mt-10" as="div">
            <Link
              href="#services"
              aria-label="Ver propiedades"
              className="group inline-flex items-center gap-3 rounded-full bg-brand-primary px-7 py-4 text-sm font-medium uppercase tracking-wide text-white transition-all duration-300 ease-out hover:scale-[1.02]"
            >
              Ver Propiedades
              <ArrowRight className="h-4 w-4 transition-all duration-300 ease-out group-hover:translate-x-1" />
            </Link>
          </BlurText>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center text-[11px] uppercase tracking-[0.25em] text-brand-primary">
        <span>Bajar</span>
        <span className="mt-2 h-10 w-px animate-pulse bg-brand-primary" />
      </div>
    </section>
  );
}
