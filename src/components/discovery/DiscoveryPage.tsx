import { useState } from 'react';
import { Header } from './Header';
import { SearchBar } from './SearchBar';
import { FilterChips } from './FilterChips';
import { PropertyGrid } from './PropertyGrid';
import { MapToggle } from './MapToggle';

export function DiscoveryPage() {
  const [currentFilter, setCurrentFilter] = useState('trending');
  const [isMapView, setIsMapView] = useState(false);

  return (
    <div className="min-h-screen bg-warm-cream font-body">
      {/* Header */}
      <Header />

      {/* Main content */}
      <main className="pt-20">
        {/* Search bar section */}
        <div className="pt-8 pb-6">
          <SearchBar />
        </div>

        {/* Filter chips */}
        <FilterChips onFilterChange={setCurrentFilter} />

        {/* Property grid */}
        <div className="px-6 lg:px-16 py-12">
          {isMapView ? (
            <div className="w-full h-[calc(100vh-300px)] bg-gray-200 rounded-2xl flex items-center justify-center">
              <p className="text-text-secondary font-body">
                Map view placeholder - would contain interactive map with property pins
              </p>
            </div>
          ) : (
            <PropertyGrid filter={currentFilter} />
          )}
        </div>
      </main>

      {/* Map toggle button */}
      <MapToggle onToggle={setIsMapView} />

      {/* Add bottom padding for the map toggle */}
      <div className="h-24" />
    </div>
  );
}
