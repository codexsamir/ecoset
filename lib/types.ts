export type Service = {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  badge?: string;
  image: string;
};

export type Testimonial = {
  id: string;
  name: string;
  city: string;
  quote: string;
  service: string;
};

export type Property = {
  id: string;
  title: string;
  type: 'Apartamento' | 'Casa' | 'Villa' | 'Terreno';
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  size: number;
  featured: boolean;
  images: string[];
  description: string;
  coordinates: { lat: number; lng: number };
};
