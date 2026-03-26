import { Building2, ChartNoAxesCombined, Handshake, Star } from 'lucide-react';
import { Reveal } from '@/components/ecoset/Reveal';
import { trustBadges } from '@/lib/ecoset-data';

const icons = [Building2, Handshake, ChartNoAxesCombined, Star];

export function TrustBadges() {
  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {trustBadges.map((badge, idx) => {
          const Icon = icons[idx];
          return (
            <Reveal key={badge.title} delay={idx * 80}>
              <article className="layered-shadow h-full rounded-3xl bg-[var(--bg-soft)] p-7 transition-all duration-300 ease-out hover:scale-[1.02]">
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-serif text-2xl text-brand-primary">{badge.title}</h3>
                <p className="mt-3 text-[color:rgba(26,26,26,0.8)]">{badge.description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
