import type { Metadata } from 'next';
import { Footer } from '@/components/ecoset/Footer';
import { Navbar } from '@/components/ecoset/Navbar';
import { PropertiesListing } from '@/components/ecoset/PropertiesListing';

export const metadata: Metadata = {
  title: 'Propiedades | Ecoset Serveis Immobiliaris',
  description:
    'Explora apartamentos, casas, villas y terrenos con filtros avanzados en Garraf, Sitges y Sant Pere de Ribes.'
};

export default function PropertiesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <PropertiesListing />
      </main>
      <Footer />
    </>
  );
}
