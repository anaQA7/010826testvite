import { useState } from 'react';
import { Heart, Star } from 'lucide-react';
import { motion } from 'framer-motion';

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

interface PropertyCardProps {
  property: Property;
  index: number;
}

export function PropertyCard({ property, index }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-3">
        {/* Skeleton loader */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse" />
        )}
        
        {/* Property image */}
        <img
          src={property.image}
          alt={property.title}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            boxShadow: 'inset 0 0 60px rgba(0,0,0,0.1)',
          }}
        />

        {/* Favorite button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full hover:scale-110 transition-transform duration-200"
        >
          <motion.div
            animate={isFavorite ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                isFavorite ? 'fill-airbnb-pink text-airbnb-pink' : 'text-text-primary'
              }`}
            />
          </motion.div>
        </button>

        {/* Hover shadow effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{
          boxShadow: '0 12px 24px rgba(0,0,0,0.12)',
        }} />
      </div>

      {/* Property details */}
      <div className="space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-body font-semibold text-text-primary text-[15px] line-clamp-1 group-hover:underline">
            {property.title}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="h-3.5 w-3.5 fill-text-primary text-text-primary" />
            <span className="font-body text-sm text-text-primary">
              {property.rating.toFixed(2)}
            </span>
          </div>
        </div>

        <p className="font-body text-sm text-text-secondary">
          {property.location}
        </p>

        <p className="font-body text-sm text-text-secondary">
          {property.dates}
        </p>

        <div className="flex items-baseline gap-1 pt-1">
          <span className="font-mono text-text-primary font-medium text-[15px]">
            ${property.price}
          </span>
          <span className="font-body text-sm text-text-secondary">night</span>
        </div>
      </div>
    </motion.div>
  );
}
