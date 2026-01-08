import { useState } from 'react';
import { Search, MapPin, Calendar, Users, Plus, Minus } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { motion, AnimatePresence } from 'framer-motion';

export function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location, setLocation] = useState('');
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });
  const [guests, setGuests] = useState(1);

  const handleSearch = () => {
    console.log('Searching...', { location, dateRange, guests });
    setIsOpen(false);
  };

  return (
    <>
      {/* Compact search bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto w-full max-w-3xl px-6 lg:px-0"
      >
        <button
          onClick={() => setIsOpen(true)}
          className="w-full bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow duration-200 p-2 flex items-center gap-4 border border-border-light"
          style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05)' }}
        >
          <div className="flex-1 flex items-center gap-4 px-4">
            <div className="flex-1 text-left">
              <p className="text-sm font-body font-semibold text-text-primary">Anywhere</p>
            </div>
            <div className="h-6 w-px bg-border-light" />
            <div className="flex-1 text-left">
              <p className="text-sm font-body font-semibold text-text-primary">Any week</p>
            </div>
            <div className="h-6 w-px bg-border-light" />
            <div className="flex-1 text-left">
              <p className="text-sm font-body text-text-secondary">Add guests</p>
            </div>
          </div>
          <div className="bg-airbnb-pink rounded-full p-3 mr-1">
            <Search className="h-4 w-4 text-white" />
          </div>
        </button>
      </motion.div>

      {/* Expanded search modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl p-0 bg-white rounded-3xl overflow-hidden">
          <DialogTitle className="sr-only">Search for properties</DialogTitle>
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="p-8"
          >
            <h2 className="text-2xl font-display font-bold text-text-primary mb-8">
              Search for your next stay
            </h2>

            {/* Location */}
            <div className="mb-6">
              <label className="block text-sm font-body font-semibold text-text-primary mb-2">
                Where
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Search destinations"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-border-light focus:outline-none focus:ring-2 focus:ring-airbnb-pink font-body text-lg"
                />
              </div>
            </div>

            {/* Date Range */}
            <div className="mb-6">
              <label className="block text-sm font-body font-semibold text-text-primary mb-2">
                When
              </label>
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary" />
                  <input
                    type="text"
                    value={dateRange.from ? dateRange.from.toLocaleDateString() : ''}
                    readOnly
                    placeholder="Check in"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-border-light focus:outline-none focus:ring-2 focus:ring-airbnb-pink font-body cursor-pointer"
                  />
                </div>
                <div className="flex-1 relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary" />
                  <input
                    type="text"
                    value={dateRange.to ? dateRange.to.toLocaleDateString() : ''}
                    readOnly
                    placeholder="Check out"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-border-light focus:outline-none focus:ring-2 focus:ring-airbnb-pink font-body cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Guests */}
            <div className="mb-8">
              <label className="block text-sm font-body font-semibold text-text-primary mb-2">
                Who
              </label>
              <div className="flex items-center justify-between p-4 rounded-xl border border-border-light">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-text-secondary" />
                  <span className="font-body text-lg text-text-primary">
                    {guests} {guests === 1 ? 'guest' : 'guests'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    className="rounded-full w-8 h-8"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setGuests(guests + 1)}
                    className="rounded-full w-8 h-8"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Search button */}
            <Button
              onClick={handleSearch}
              className="w-full bg-gradient-to-r from-airbnb-pink to-[#E61E4D] hover:from-[#E61E4D] hover:to-airbnb-pink text-white font-body font-semibold py-6 rounded-xl text-lg transition-all duration-200"
            >
              <Search className="h-5 w-5 mr-2" />
              Search
            </Button>
          </motion.div>
        </DialogContent>
      </Dialog>
    </>
  );
}
