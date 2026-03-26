'use client';

import { CheckCircle2, Send } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '@/components/ecoset/Reveal';
import { SectionHeading } from '@/components/ecoset/SectionHeading';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="rounded-3xl bg-brand-primary p-8 text-white md:p-14">
          <SectionHeading
            label="Novedades"
            title="Recibe nuevas propiedades antes que nadie"
            subtitle="Descubre nuevos inmuebles y novedades del mercado en tu correo."
            inverted
          />

          {!success ? (
            <form
              className="mt-10 flex flex-col gap-4 md:flex-row"
              onSubmit={(event) => {
                event.preventDefault();
                if (!email.trim()) return;
                setSuccess(true);
                setEmail('');
              }}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Correo electronico
              </label>
              <input
                id="newsletter-email"
                aria-label="Correo electronico"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Correo electronico"
                className="h-14 flex-1 rounded-full border border-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.12)] px-6 text-white placeholder:text-[rgba(255,255,255,0.7)] backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-[rgba(255,255,255,0.45)]"
              />
              <button
                aria-label="Suscribirse"
                type="submit"
                className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[rgba(255,255,255,0.95)] px-8 text-sm uppercase tracking-wide text-brand-primary transition-all duration-300 ease-out hover:scale-[1.02]"
              >
                Suscribirme
                <Send className="h-4 w-4 transition-all duration-300 ease-out group-hover:translate-x-1" />
              </button>
            </form>
          ) : (
            <div className="mt-10 inline-flex items-center gap-3 rounded-3xl border border-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.12)] px-6 py-4 backdrop-blur-sm">
              <CheckCircle2 className="h-5 w-5" />
              <p>Perfecto. Ya estas suscrito a las alertas de nuevas propiedades.</p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
