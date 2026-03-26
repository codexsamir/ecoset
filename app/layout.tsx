import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import '@/app/globals.css';
import { Providers } from '@/app/providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair'
});

export const metadata: Metadata = {
  title: 'Ecoset Serveis Immobiliaris | Inmobiliaria Sant Pere de Ribes',
  description:
    'Ecoset Serveis Immobiliaris S.L. ofrece venta, alquiler, valoracion y asesoramiento inmobiliario en Garraf y Sitges.',
  keywords: ['Inmobiliaria Sant Pere de Ribes', 'Comprar casa Sitges', 'Ecoset Serveis Immobiliaris']
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${playfair.variable} bg-background text-foreground`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
