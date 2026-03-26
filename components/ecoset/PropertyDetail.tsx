'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Bath, BedDouble, CalendarCheck2, MapPinned, Square } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '@/components/ecoset/Reveal';
import { Property } from '@/lib/types';

export function PropertyDetail({ property }: { property: Property }) {
  const [activeImage, setActiveImage] = useState(property.images[0]);
  const [sent, setSent] = useState(false);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Link href="/properties" className="text-sm text-brand-primary">
          Volver a propiedades
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <Reveal className="relative aspect-[16/10] overflow-hidden rounded-3xl">
              <Image src={activeImage} alt={property.title} fill className="object-cover" />
            </Reveal>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {property.images.map((image, idx) => (
                <Reveal key={image} delay={idx * 80}>
                  <button
                    aria-label={`Seleccionar imagen ${idx + 1}`}
                    onClick={() => setActiveImage(image)}
                    className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl"
                  >
                    <Image src={image} alt={`${property.title} view ${idx + 1}`} fill className="object-cover" />
                  </button>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10 rounded-3xl bg-[var(--bg-soft)] p-7 layered-shadow">
              <h2 className="font-serif text-3xl text-brand-primary">Descripcion</h2>
              <p className="mt-4 text-[color:rgba(26,26,26,0.8)]">{property.description}</p>
            </Reveal>

            <Reveal className="mt-6 overflow-hidden rounded-3xl layered-shadow">
              <iframe
                title="Mapa de la propiedad"
                aria-label="Mapa de ubicacion de la propiedad"
                src={`https://maps.google.com/maps?q=${property.coordinates.lat},${property.coordinates.lng}&z=14&output=embed`}
                className="h-[350px] w-full border-0"
                loading="lazy"
              />
            </Reveal>
          </div>

          <div className="space-y-6">
            <Reveal className="rounded-3xl bg-[var(--bg-soft)] p-7 layered-shadow">
              <p className="text-xs uppercase tracking-[0.3em] text-[color:rgba(26,26,26,0.7)]">
                {property.type}
              </p>
              <h1 className="mt-2 font-serif text-4xl text-brand-primary text-balance">{property.title}</h1>
              <p className="mt-2 inline-flex items-center gap-2 text-[color:rgba(26,26,26,0.8)]">
                <MapPinned className="h-4 w-4" />
                {property.location}
              </p>
              <p className="mt-6 text-3xl text-brand-primary">EUR {property.price.toLocaleString('en-US')}</p>

              <div className="mt-6 grid grid-cols-3 gap-3 text-sm text-[color:rgba(26,26,26,0.8)]">
                <div className="rounded-3xl bg-background p-3 text-center">
                  <BedDouble className="mx-auto h-4 w-4" />
                  <p className="mt-1">{property.bedrooms || '-'} Hab</p>
                </div>
                <div className="rounded-3xl bg-background p-3 text-center">
                  <Bath className="mx-auto h-4 w-4" />
                  <p className="mt-1">{property.bathrooms || '-'} Banos</p>
                </div>
                <div className="rounded-3xl bg-background p-3 text-center">
                  <Square className="mx-auto h-4 w-4" />
                  <p className="mt-1">{property.size} m2</p>
                </div>
              </div>
            </Reveal>

            <Reveal className="rounded-3xl bg-brand-primary p-7 text-white layered-shadow">
              <h2 className="font-serif text-3xl">Agenda una visita</h2>
              {!sent ? (
                <form
                  className="mt-4 space-y-3"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setSent(true);
                  }}
                >
                  <input
                    aria-label="Nombre completo"
                    required
                    placeholder="Nombre completo"
                    className="h-12 w-full rounded-full border border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.1)] px-4 text-white placeholder:text-[rgba(255,255,255,0.7)]"
                  />
                  <input
                    aria-label="Correo"
                    type="email"
                    required
                    placeholder="Correo electronico"
                    className="h-12 w-full rounded-full border border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.1)] px-4 text-white placeholder:text-[rgba(255,255,255,0.7)]"
                  />
                  <textarea
                    aria-label="Mensaje"
                    rows={4}
                    placeholder="Fecha preferida y mensaje"
                    className="w-full rounded-3xl border border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.1)] p-4 text-white placeholder:text-[rgba(255,255,255,0.7)]"
                  />
                  <button
                    aria-label="Agendar visita"
                    className="inline-flex items-center gap-2 rounded-full bg-[rgba(255,255,255,0.95)] px-5 py-3 text-xs uppercase tracking-wide text-brand-primary transition-all duration-300 ease-out hover:scale-[1.02]"
                  >
                    Agendar visita
                    <CalendarCheck2 className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <p className="mt-4 rounded-3xl border border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.12)] p-4 text-[rgba(255,255,255,0.9)]">
                  Gracias. Un asesor se pondra en contacto contigo en breve.
                </p>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
