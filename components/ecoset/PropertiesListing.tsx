'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Bath, BedDouble, Heart, MapPin, SlidersHorizontal, Square } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Reveal } from '@/components/ecoset/Reveal';
import { SectionHeading } from '@/components/ecoset/SectionHeading';
import { useFavorites } from '@/context/FavoritesContext';
import { properties } from '@/lib/ecoset-data';

const propertyTypes = ['Todas', 'Apartamento', 'Casa', 'Villa', 'Terreno'] as const;
const sortOptions = ['Precio (menor a mayor)', 'Mas recientes', 'Destacadas'] as const;

export function PropertiesListing() {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [type, setType] = useState<(typeof propertyTypes)[number]>('Todas');
  const [maxPrice, setMaxPrice] = useState(2000000);
  const [bedrooms, setBedrooms] = useState(0);
  const [location, setLocation] = useState('Todas');
  const [sort, setSort] = useState<(typeof sortOptions)[number]>('Destacadas');

  const locations = useMemo(() => ['Todas', ...new Set(properties.map((item) => item.location))], []);

  const filtered = useMemo(() => {
    const result = properties.filter((property) => {
      const typeMatch = type === 'Todas' || property.type === type;
      const priceMatch = property.price <= maxPrice;
      const bedsMatch = property.bedrooms >= bedrooms;
      const locationMatch = location === 'Todas' || property.location === location;
      return typeMatch && priceMatch && bedsMatch && locationMatch;
    });

    if (sort === 'Precio (menor a mayor)') {
      return [...result].sort((a, b) => a.price - b.price);
    }
    if (sort === 'Mas recientes') {
      return [...result].reverse();
    }
    return [...result].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [type, maxPrice, bedrooms, location, sort]);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Propiedades"
          title="Descubre viviendas e inversiones en Garraf"
          subtitle="Filtra por tipo, presupuesto, dormitorios y ubicacion para encontrar tu mejor opcion."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[300px_1fr]">
          <aside className="layered-shadow rounded-3xl bg-[var(--bg-soft)] p-6 h-fit">
            <h2 className="inline-flex items-center gap-2 font-serif text-2xl text-brand-primary">
              <SlidersHorizontal className="h-5 w-5" />
              Filtros
            </h2>

            <div className="mt-6 space-y-5">
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-[color:rgba(26,26,26,0.7)]">
                  Tipo de propiedad
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {propertyTypes.map((propertyType) => (
                    <button
                      key={propertyType}
                      aria-label={`Filtrar tipo ${propertyType}`}
                      className={`rounded-full px-3 py-2 text-xs transition-all duration-300 ease-out ${
                        type === propertyType
                          ? 'bg-brand-primary text-white'
                          : 'bg-[rgba(255,255,255,0.7)] text-[color:rgba(26,26,26,0.8)]'
                      }`}
                      onClick={() => setType(propertyType)}
                    >
                      {propertyType}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="price" className="text-xs uppercase tracking-[0.2em] text-[color:rgba(26,26,26,0.7)]">
                  Rango de precio (hasta)
                </label>
                <input
                  id="price"
                  aria-label="Rango de precio"
                  type="range"
                  min={100000}
                  max={2000000}
                  step={10000}
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(Number(event.target.value))}
                  className="mt-3 w-full accent-brand-primary"
                />
                <p className="mt-2 text-sm text-[color:rgba(26,26,26,0.8)]">
                  EUR {maxPrice.toLocaleString('en-US')}
                </p>
              </div>

              <div>
                <label htmlFor="bedrooms" className="text-xs uppercase tracking-[0.2em] text-[color:rgba(26,26,26,0.7)]">
                  Dormitorios
                </label>
                <select
                  id="bedrooms"
                  aria-label="Dormitorios"
                  value={bedrooms}
                  onChange={(event) => setBedrooms(Number(event.target.value))}
                  className="mt-2 h-11 w-full rounded-full border border-[rgba(26,26,26,0.12)] bg-background px-4 text-sm"
                >
                  <option value={0}>Cualquiera</option>
                  <option value={1}>1+</option>
                  <option value={2}>2+</option>
                  <option value={3}>3+</option>
                  <option value={4}>4+</option>
                </select>
              </div>

              <div>
                <label htmlFor="location" className="text-xs uppercase tracking-[0.2em] text-[color:rgba(26,26,26,0.7)]">
                  Ubicacion
                </label>
                <select
                  id="location"
                  aria-label="Ubicacion"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  className="mt-2 h-11 w-full rounded-full border border-[rgba(26,26,26,0.12)] bg-background px-4 text-sm"
                >
                  {locations.map((place) => (
                    <option key={place} value={place}>
                      {place}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sort" className="text-xs uppercase tracking-[0.2em] text-[color:rgba(26,26,26,0.7)]">
                  Ordenar por
                </label>
                <select
                  id="sort"
                  aria-label="Ordenar"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as (typeof sortOptions)[number])}
                  className="mt-2 h-11 w-full rounded-full border border-[rgba(26,26,26,0.12)] bg-background px-4 text-sm"
                >
                  {sortOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </aside>

          <div>
            <p className="mb-5 text-sm text-[color:rgba(26,26,26,0.8)]">
              {filtered.length} propiedades encontradas
            </p>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((property, idx) => (
                <Reveal key={property.id} delay={idx * 80}>
                  <article className="group layered-shadow overflow-hidden rounded-3xl bg-[var(--bg-soft)] transition-all duration-300 ease-out hover:scale-[1.02]">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={property.images[0]}
                        alt={property.title}
                        fill
                        className="object-cover transition-all duration-300 ease-out group-hover:scale-[1.02]"
                      />
                      <button
                        aria-label={`Guardar ${property.title}`}
                        onClick={() => toggleFavorite(property.id)}
                        className={`absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ease-out ${
                          isFavorite(property.id)
                            ? 'bg-brand-primary text-white'
                            : 'bg-[rgba(255,255,255,0.82)] text-brand-primary'
                        }`}
                      >
                        <Heart className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="p-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-[color:rgba(26,26,26,0.7)]">
                        {property.type}
                      </p>
                      <h3 className="mt-2 font-serif text-xl text-brand-primary text-balance">
                        {property.title}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1 text-sm text-[color:rgba(26,26,26,0.8)]">
                        <MapPin className="h-3.5 w-3.5" />
                        {property.location}
                      </p>
                      <div className="mt-4 flex items-center gap-3 text-xs text-[color:rgba(26,26,26,0.8)]">
                        <span className="inline-flex items-center gap-1">
                          <BedDouble className="h-4 w-4" />
                          {property.bedrooms || '-'} hab
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Bath className="h-4 w-4" />
                          {property.bathrooms || '-'} banos
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Square className="h-4 w-4" />
                          {property.size} m2
                        </span>
                      </div>
                      <div className="mt-5 flex items-center justify-between">
                        <p className="text-lg font-medium text-brand-primary">
                          EUR {property.price.toLocaleString('en-US')}
                        </p>
                        <Link
                          href={`/properties/${property.id}`}
                          aria-label={`Ver detalles de ${property.title}`}
                          className="rounded-full bg-brand-primary px-4 py-2 text-xs uppercase tracking-wide text-white"
                        >
                          Ver Detalles
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
