import { useState } from 'react';
import { Map, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface MapToggleProps {
  onToggle?: (isMapView: boolean) => void;
}

export function MapToggle({ onToggle }: MapToggleProps) {
  const [isMapView, setIsMapView] = useState(false);

  const handleToggle = () => {
    const newState = !isMapView;
    setIsMapView(newState);
    onToggle?.(newState);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
    >
      <Button
        onClick={handleToggle}
        className="bg-text-primary hover:bg-text-primary/90 text-white font-body font-semibold px-6 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 flex items-center gap-2"
      >
        <AnimatePresence mode="wait">
          {isMapView ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              <X className="h-5 w-5" />
              <span>Show list</span>
            </motion.div>
          ) : (
            <motion.div
              key="map"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              <Map className="h-5 w-5" />
              <span>Show map</span>
            </motion.div>
          )}
        </AnimatePresence>
      </Button>
    </motion.div>
  );
}
