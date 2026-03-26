import { Property, Service, Testimonial } from '@/lib/types';

export const navLinks = [
  { href: '#about', label: 'Nosotros' },
  { href: '#services', label: 'Servicios' },
  { href: '/properties', label: 'Propiedades' },
  { href: '#contact', label: 'Contacto' }
];

export const trustBadges = [
  {
    title: 'Local Market Experts',
    description: 'Conocimiento profundo del mercado inmobiliario del Garraf.'
  },
  {
    title: 'Atencion Personalizada',
    description: 'Acompañamiento a medida desde la busqueda hasta la firma.'
  },
  {
    title: 'Valoraciones Precisas',
    description: 'Tasaciones y recomendaciones basadas en datos reales.'
  },
  {
    title: 'Confianza de Clientes',
    description: 'Reputacion consolidada con compradores y vendedores satisfechos.'
  }
];

export const services: Service[] = [
  {
    id: 'sale-service',
    name: 'Servicio de Venta de Propiedades',
    description: 'Gestion integral para vender tu inmueble',
    price: '% comision',
    category: 'Ventas',
    badge: 'Popular',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'buy-assistance',
    name: 'Asistencia en Compra',
    description: 'Representacion del comprador',
    price: 'A consultar',
    category: 'Compra',
    image:
      'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'valuation',
    name: 'Valoracion de Propiedad',
    description: 'Tasacion precisa de viviendas',
    price: 'EUR 150-300',
    category: 'Consultoria',
    badge: 'Esencial',
    image:
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'long-rental',
    name: 'Alquiler de Larga Duracion',
    description: 'Encuentra o publica inmuebles en alquiler',
    price: 'A consultar',
    category: 'Alquiler',
    image:
      'https://images.unsplash.com/photo-1472224371017-08207f84aaae?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'seasonal-rental',
    name: 'Alquileres de Temporada',
    description: 'Vacacional y estancias cortas',
    price: 'A consultar',
    category: 'Alquiler',
    badge: 'Tendencia',
    image:
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'investment',
    name: 'Asesoria de Inversion',
    description: 'Estrategia inmobiliaria enfocada en rentabilidad',
    price: 'A consultar',
    category: 'Inversion',
    badge: 'Premium',
    image:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'marketing',
    name: 'Marketing Inmobiliario',
    description: 'Publicacion y promocion profesional',
    price: 'Incluido',
    category: 'Ventas',
    image:
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'legal',
    name: 'Asistencia Legal',
    description: 'Documentacion y contratos',
    price: 'A consultar',
    category: 'Legal',
    image:
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'management',
    name: 'Gestion de Propiedades',
    description: 'Administracion continua de alquileres',
    price: '% gestion',
    category: 'Gestion',
    image:
      'https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'mortgage',
    name: 'Asesoramiento Hipotecario',
    description: 'Acompanamiento en financiacion',
    price: 'A consultar',
    category: 'Soporte',
    badge: 'Util',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Carlos',
    city: 'Sitges',
    quote: 'Gran profesionalidad y atención personalizada.',
    service: 'Compra de propiedad'
  },
  {
    id: '2',
    name: 'Laura',
    city: 'Barcelona',
    quote: 'Nos ayudaron a encontrar la casa perfecta.',
    service: 'Compra'
  },
  {
    id: '3',
    name: 'Marc',
    city: 'Vilanova',
    quote: 'Proceso rápido y transparente.',
    service: 'Venta'
  },
  {
    id: '4',
    name: 'Anna',
    city: 'Sitges',
    quote: 'Muy buena comunicación en todo momento.',
    service: 'Alquiler'
  },
  {
    id: '5',
    name: 'Jordi',
    city: 'Tarragona',
    quote: 'Recomendable al 100%.',
    service: 'Inversion'
  },
  {
    id: '6',
    name: 'Elena',
    city: 'Barcelona',
    quote: 'Gran conocimiento del mercado local.',
    service: 'Valoracion'
  },
  {
    id: '7',
    name: 'David',
    city: 'Sitges',
    quote: 'Profesionales y cercanos.',
    service: 'Compra'
  },
  {
    id: '8',
    name: 'Marta',
    city: 'Vilanova',
    quote: 'Vendieron mi piso rápidamente.',
    service: 'Venta'
  },
  {
    id: '9',
    name: 'Sergio',
    city: 'Barcelona',
    quote: 'Muy satisfecho con el servicio.',
    service: 'Alquiler'
  }
];

export const properties: Property[] = [
  {
    id: 'mediterranean-villa-sitges',
    title: 'Villa mediterranea con terraza al mar',
    type: 'Villa',
    price: 1250000,
    location: 'Sitges',
    bedrooms: 4,
    bathrooms: 3,
    size: 265,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753052-3f21033526f6?auto=format&fit=crop&w=1600&q=80'
    ],
    description:
      'Villa luminosa con terraza panoramica, interior abierto y acabados premium a pocos minutos de la costa.',
    coordinates: { lat: 41.2351, lng: 1.8114 }
  },
  {
    id: 'garden-house-ribes',
    title: 'Casa contemporanea con jardin',
    type: 'Casa',
    price: 690000,
    location: 'Sant Pere de Ribes',
    bedrooms: 3,
    bathrooms: 2,
    size: 185,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1576941089067-2de3c901e126?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1598228723793-52759bba239c?auto=format&fit=crop&w=1600&q=80'
    ],
    description:
      'Distribucion familiar, jardin privado y luz natural para vivir todo el año en Garraf.',
    coordinates: { lat: 41.2603, lng: 1.7737 }
  },
  {
    id: 'coastal-apartment-vilanova',
    title: 'Apartamento costero cerca del puerto',
    type: 'Apartamento',
    price: 410000,
    location: 'Vilanova i la Geltru',
    bedrooms: 2,
    bathrooms: 2,
    size: 98,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1600&q=80'
    ],
    description:
      'Apartamento moderno con acceso al puerto, gran balcon y excelente conexion a servicios y transporte.',
    coordinates: { lat: 41.215, lng: 1.7272 }
  },
  {
    id: 'hillside-land-garraf',
    title: 'Parcela urbanizable en ladera',
    type: 'Terreno',
    price: 260000,
    location: 'Garraf',
    bedrooms: 0,
    bathrooms: 0,
    size: 740,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?auto=format&fit=crop&w=1600&q=80'
    ],
    description:
      'Parcela lista para invertir con uso residencial permitido y vistas abiertas de las colinas del Garraf.',
    coordinates: { lat: 41.2687, lng: 1.8567 }
  },
  {
    id: 'luxury-villa-castelldefels',
    title: 'Villa de lujo con piscina infinity',
    type: 'Villa',
    price: 1890000,
    location: 'Castelldefels',
    bedrooms: 5,
    bathrooms: 4,
    size: 360,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566752227-8f7f0f6f965f?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600047508788-7867d2f59503?auto=format&fit=crop&w=1600&q=80'
    ],
    description:
      'Arquitectura de alto nivel con zona wellness privada, vistas al mar y domotica integral.',
    coordinates: { lat: 41.2782, lng: 1.9693 }
  },
  {
    id: 'city-apartment-barcelona',
    title: 'Apartamento de diseño en Eixample',
    type: 'Apartamento',
    price: 780000,
    location: 'Barcelona',
    bedrooms: 3,
    bathrooms: 2,
    size: 130,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1464890100898-a385f744067f?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80'
    ],
    description:
      'Vivienda en el centro de Barcelona con reforma premium, techos altos y gran potencial de rentabilidad.',
    coordinates: { lat: 41.3917, lng: 2.1649 }
  }
];
