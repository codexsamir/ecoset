import { Reveal } from '@/components/ecoset/Reveal';
import { SectionHeading } from '@/components/ecoset/SectionHeading';
import { testimonials } from '@/lib/ecoset-data';

const duplicated = [...testimonials, ...testimonials];

function Column({ items, reverse = false }: { items: typeof duplicated; reverse?: boolean }) {
  return (
    <div
      className={`space-y-4 ${
        reverse ? 'animate-scroll-up hover:[animation-duration:60s]' : 'animate-scroll-down hover:[animation-duration:60s]'
      }`}
    >
      {items.map((testimonial, index) => (
        <article key={`${testimonial.id}-${index}`} className="rounded-3xl bg-white p-6 layered-shadow">
          <p className="font-serif text-xl text-brand-primary">“{testimonial.quote}”</p>
          <div className="mt-5 flex items-center justify-between">
            <p className="text-sm text-[color:rgba(26,26,26,0.8)]">
              {testimonial.name} - {testimonial.city}
            </p>
            <span className="rounded-full bg-[rgba(201,169,110,0.2)] px-3 py-1 text-[10px] uppercase tracking-wide text-brand-primary">
              {testimonial.service}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section id="reviews" className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          centered
          label="Opiniones"
          title="Confianza de compradores, vendedores e inversores"
          subtitle="Asesoria personalizada y gestion transparente desde el primer contacto."
        />

        <Reveal className="relative mt-14 h-[600px] overflow-hidden rounded-3xl bg-[var(--bg-soft)] p-4 md:p-6">
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent z-10" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />

          <div className="grid h-full gap-4 md:grid-cols-3">
            <Column items={duplicated} />
            <Column items={duplicated} reverse />
            <Column items={duplicated} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
