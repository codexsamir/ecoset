import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/ecoset/Footer';
import { Navbar } from '@/components/ecoset/Navbar';
import { PropertyDetail } from '@/components/ecoset/PropertyDetail';
import { properties } from '@/lib/ecoset-data';

export function generateStaticParams() {
  return properties.map((property) => ({ id: property.id }));
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const property = properties.find((item) => item.id === params.id);
  if (!property) {
    return { title: 'Propiedad no encontrada | Ecoset' };
  }

  return {
    title: `${property.title} | Propiedades Ecoset`,
    description: `${property.type} en ${property.location} por EUR ${property.price.toLocaleString('en-US')}.`
  };
}

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = properties.find((item) => item.id === params.id);

  if (!property) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="pt-24">
        <PropertyDetail property={property} />
      </main>
      <Footer />
    </>
  );
}
