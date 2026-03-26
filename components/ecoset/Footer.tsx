import Link from 'next/link';
import { Globe, Heart, House } from 'lucide-react';

const columns = [
  {
    title: 'Propiedades',
    links: [
      { label: 'Comprar', href: '/properties' },
      { label: 'Alquilar', href: '/properties' },
      { label: 'Destacadas', href: '/properties' },
      { label: 'Inversion', href: '/properties' }
    ]
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Nosotros', href: '#about' },
      { label: 'Resenas', href: '#reviews' },
      { label: 'Blog', href: '/' }
    ]
  },
  {
    title: 'Soporte',
    links: [
      { label: 'Contacto', href: '#contact' },
      { label: 'Preguntas frecuentes', href: '/' },
      { label: 'Legal', href: '/' }
    ]
  }
];

const socials = [
  { icon: Heart, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Globe, label: 'Facebook', href: 'https://facebook.com' },
  { icon: House, label: 'LinkedIn', href: 'https://linkedin.com' }
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-x-0 bottom-8 text-center font-serif text-[200px] leading-none text-brand-primary opacity-20 md:text-[400px]">
        ECOSET
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 pb-20 md:grid-cols-4">
          <div>
            <h2 className="font-serif text-3xl text-brand-primary">Ecoset Serveis Immobiliaris</h2>
            <p className="mt-4 max-w-xs text-[color:rgba(26,26,26,0.8)]">
              Tu partner de confianza en el sector inmobiliario.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-background text-brand-primary layered-shadow transition-all duration-300 ease-out hover:bg-brand-primary hover:text-white"
                >
                  <social.icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[color:rgba(26,26,26,0.7)]">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[color:rgba(26,26,26,0.8)] transition-all duration-300 ease-out hover:text-brand-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-[rgba(26,26,26,0.14)] py-6 text-sm text-[color:rgba(26,26,26,0.7)] md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Ecoset Serveis Immobiliaris S.L.</p>
          <div className="flex gap-5">
            <Link href="/" className="hover:text-brand-primary">
              Politica de privacidad
            </Link>
            <Link href="/" className="hover:text-brand-primary">
              Terminos y condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
