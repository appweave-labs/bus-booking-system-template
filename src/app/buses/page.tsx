'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { BusListItem, SeatType, DepartureSlot } from '@/types';

function BusListContent() {
  const searchParams = useSearchParams();
  const [buses] = useState<BusListItem[]>([]);
  const [filters, setFilters] = useState({
    seatTypes: [] as string[],
    acOptions: [] as string[],
    departureSlots: [] as string[]
  });

  useEffect(() => {
    // TODO: Fetch buses from API based on search params and filters
    const departureCity = searchParams.get('departureCity');
    const arrivalCity = searchParams.get('arrivalCity');
    const date = searchParams.get('date');
    
    console.log('Search params:', { departureCity, arrivalCity, date });
    // TODO: API call to fetch buses
  }, [searchParams, filters]);

  
  const handleFilterChange = () => {
    // TODO: Implement Filter Logic
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* Filter Sidebar */}
          <div className="w-1/4 bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Filters</h3>
            
            {/* Seat Type Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-2 text-gray-700">Seat Type</h4>
              <div className="space-y-2">
                {Object.values(SeatType).map(type => (
                  <label key={type} className="flex items-center text-gray-600">
                    <input
                      type="checkbox"
                      value={type}
                      checked={filters.seatTypes.includes(type)}
                      onChange={(e) => handleFilterChange()}
                      className="mr-2"
                    />
                    <span className="capitalize text-gray-600">{type.replace('-', ' ')}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* AC/Non-AC Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-2 text-gray-700">AC/Non-AC</h4>
              <div className="space-y-2">
                <label className="flex items-center text-gray-600">
                  <input
                    type="checkbox"
                    value="true"
                    checked={filters.acOptions.includes('true')}
                    onChange={(e) => handleFilterChange()}
                    className="mr-2"
                  />
                  AC
                </label>
                <label className="flex items-center text-gray-600">
                  <input
                    type="checkbox"
                    value="false"
                    checked={filters.acOptions.includes('false')}
                    onChange={(e) => handleFilterChange()}
                    className="mr-2"
                  />
                  Non-AC
                </label>
              </div>
            </div>

            {/* Departure Slots Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-2 text-gray-700">Departure Time</h4>
              <div className="space-y-2">
                {[
                  { value: DepartureSlot.MORNING, label: 'Morning (6 AM - 12 PM)' },
                  { value: DepartureSlot.AFTERNOON, label: 'Afternoon (12 PM - 4 PM)' },
                  { value: DepartureSlot.EVENING, label: 'Evening (4 PM - 8 PM)' },
                  { value: DepartureSlot.NIGHT, label: 'Night (8 PM - 6 AM)' }
                ].map(slot => (
                  <label key={slot.value} className="flex items-center text-gray-600">
                    <input
                      type="checkbox"
                      value={slot.value}
                      checked={filters.departureSlots.includes(slot.value)}
                      onChange={(e) => handleFilterChange()}
                      className="mr-2"
                    />
                    {slot.label}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Bus List */}
          <div className="w-3/4">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Available Buses</h2>
            
            {buses.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <p className="text-gray-600">No buses found. TODO: Implement bus search.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {buses.map((bus: BusListItem) => (
                  <div key={bus.id} className="bg-white rounded-lg shadow-md p-6">
                    {/* TODO: Bus card implementation */}
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">{bus.name}</h3>
                        {/* TODO: Add bus details */}
                      </div>
                      <Link
                        href={`/seat-selection?busId=${bus.id}`}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BusListPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BusListContent />
    </Suspense>
  );
}