import { useState, useEffect } from 'react';
import { PropertyCard } from './PropertyCard';
import { Skeleton } from '@/components/ui/skeleton';

interface Property {
  id: string;
  image: string;
  title: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  dates: string;
}

// Mock data - in a real app, this would come from an API
const generateMockProperties = (): Property[] => {
  const locations = [
    'Malibu, California',
    'Tulum, Mexico',
    'Santorini, Greece',
    'Bali, Indonesia',
    'Amalfi Coast, Italy',
    'Big Sur, California',
    'Maui, Hawaii',
    'Lake Como, Italy',
    'Mykonos, Greece',
    'Byron Bay, Australia',
    'Ibiza, Spain',
    'Phuket, Thailand',
    'Costa Rica',
    'Patagonia, Chile',
    'Iceland',
    'New Zealand',
  ];

  const titles = [
    'Stunning beachfront villa',
    'Modern cabin with ocean views',
    'Luxury cliffside retreat',
    'Cozy cottage by the sea',
    'Contemporary beach house',
    'Rustic mountain escape',
    'Designer loft with panoramic views',
    'Tropical paradise hideaway',
    'Elegant coastal residence',
    'Secluded forest cabin',
    'Charming countryside estate',
    'Minimalist desert oasis',
  ];

  return Array.from({ length: 32 }, (_, i) => ({
    id: `property-${i}`,
    image: `https://images.unsplash.com/photo-${
      1600000000000 + i * 100000
    }-${Math.random().toString(36).substring(7)}?w=800&q=80&auto=format&fit=crop`,
    title: titles[Math.floor(Math.random() * titles.length)],
    location: locations[Math.floor(Math.random() * locations.length)],
    rating: 4.5 + Math.random() * 0.5,
    reviews: Math.floor(Math.random() * 200) + 20,
    price: Math.floor(Math.random() * 400) + 100,
    dates: 'Apr 15 - 20',
  }));
};

// Using actual Unsplash image IDs for variety
const propertyImages = [
  'photo-1613490493576-7fde63acd811', // Beach house
  'photo-1582268611958-ebfd161ef9cf', // Mountain cabin
  'photo-1520250497591-112f2f40a3f4', // Beach villa
  'photo-1566073771259-6a8506099945', // Modern house
  'photo-1505873242700-f289a29e1e0f', // Luxury villa
  'photo-1564013799919-ab600027ffc6', // Modern home
  'photo-1600596542815-ffad4c1539a9', // Stylish house
  'photo-1600585154340-be6161a56a0c', // Contemporary home
  'photo-1600607687939-ce8a6c25118c', // Cozy interior
  'photo-1600047509807-ba8f99d2cdde', // Luxury retreat
  'photo-1600210492493-0946911123ea', // Beach property
  'photo-1600566753086-00f18fb6b3ea', // Modern design
];

interface PropertyGridProps {
  filter?: string;
}

export function PropertyGrid({ filter }: PropertyGridProps) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    const timer = setTimeout(() => {
      const mockProperties = generateMockProperties().map((prop, i) => ({
        ...prop,
        image: `https://images.unsplash.com/${
          propertyImages[i % propertyImages.length]
        }?w=800&q=80`,
      }));
      setProperties(mockProperties);
      setLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [filter]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="w-full aspect-[4/3] rounded-2xl" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-8">
      {properties.map((property, index) => (
        <PropertyCard key={property.id} property={property} index={index} />
      ))}
    </div>
  );
}
