import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Waves,
  Home,
  TrendingUp,
  Mountain,
  Palmtree,
  Castle,
  Building2,
  TreePine,
  Tent,
  Ship,
} from 'lucide-react';

const categories = [
  { id: 'beachfront', label: 'Beachfront', icon: Waves },
  { id: 'cabins', label: 'Cabins', icon: Home },
  { id: 'trending', label: 'Trending', icon: TrendingUp },
  { id: 'mountains', label: 'Mountains', icon: Mountain },
  { id: 'tropical', label: 'Tropical', icon: Palmtree },
  { id: 'castles', label: 'Castles', icon: Castle },
  { id: 'cities', label: 'Cities', icon: Building2 },
  { id: 'countryside', label: 'Countryside', icon: TreePine },
  { id: 'camping', label: 'Camping', icon: Tent },
  { id: 'boats', label: 'Boats', icon: Ship },
];

interface FilterChipsProps {
  onFilterChange?: (filterId: string) => void;
}

export function FilterChips({ onFilterChange }: FilterChipsProps) {
  const [activeFilter, setActiveFilter] = useState<string>('trending');

  const handleFilterClick = (filterId: string) => {
    setActiveFilter(filterId);
    onFilterChange?.(filterId);
  };

  return (
    <div className="w-full border-b border-border-light bg-white">
      <div className="px-6 lg:px-16 py-4 overflow-x-auto scrollbar-hide">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.04,
              },
            },
          }}
          className="flex gap-8 min-w-max"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeFilter === category.id;

            return (
              <motion.button
                key={category.id}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
                onClick={() => handleFilterClick(category.id)}
                className={`flex flex-col items-center gap-2 pb-3 border-b-2 transition-all duration-200 ${
                  isActive
                    ? 'border-text-primary'
                    : 'border-transparent hover:border-border-light'
                }`}
              >
                <div
                  className={`transition-all duration-200 ${
                    isActive ? 'text-text-primary' : 'text-text-secondary'
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <span
                  className={`text-xs font-body font-semibold whitespace-nowrap ${
                    isActive ? 'text-text-primary' : 'text-text-secondary'
                  }`}
                >
                  {category.label}
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
