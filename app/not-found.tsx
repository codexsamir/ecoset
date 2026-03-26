import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="rounded-3xl bg-[var(--bg-soft)] p-10 text-center layered-shadow">
        <h1 className="font-serif text-4xl text-brand-primary">Propiedad no encontrada</h1>
        <p className="mt-3 text-[color:rgba(26,26,26,0.8)]">
          Esta propiedad no existe o ha sido retirada.
        </p>
        <Link
          href="/properties"
          className="mt-6 inline-block rounded-full bg-brand-primary px-6 py-3 text-sm uppercase tracking-wide text-white"
        >
          Volver a propiedades
        </Link>
      </div>
    </main>
  );
}
