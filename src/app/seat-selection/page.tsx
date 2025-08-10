'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { BusDetails } from '@/types';

function SeatSelectionContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const busId = searchParams.get('busId');
  
  const [bus] = useState<BusDetails | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    if (busId) {
      // TODO: Fetch bus details and seat layout from API
      console.log('Fetching bus details for:', busId);
    }
  }, [busId]);

  useEffect(() => {
    // TODO: Calculate total price based on selected seats
  }, [selectedSeats, bus]);

  const handleSeatSelect = (seatNumber: number) => { // eslint-disable-line @typescript-eslint/no-unused-vars
    // TODO: Implement seat selection logic 
  };

  const handleContinueToBooking = () => {
    // TODO: Implement booking continuation logic
  };

  if (!bus) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-gray-800">Loading seat layout...</p>
          <p className="text-sm text-gray-600 mt-2">TODO: Implement seat layout fetching</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Bus Info */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h1 className="text-2xl font-bold mb-2 text-gray-900">{bus.name}</h1>
            {/* TODO: Add bus route and timing details */}
          </div>

          <div className="flex gap-6">
            {/* Seat Layout */}
            <div className="w-2/3 bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Select Seats</h2>
              
              {/* TODO: Implement seat layout visualization */}
              <div className="text-center py-12 text-gray-600">
                <p>Seat layout visualization will be implemented here</p>
                <p className="text-sm mt-2">TODO: Create seat grid based on bus.seats data</p>
              </div>
            </div>

            {/* Booking Summary */}
            <div className="w-1/3 bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Booking Summary</h3>
              
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-700">Selected Seats:</span>
                  <p className="font-medium text-gray-800">
                    {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None selected'}
                  </p>
                </div>
                
                <div>
                  <span className="text-sm text-gray-700">Total Amount:</span>
                  <p className="text-lg font-bold text-green-600">₹{totalPrice}</p>
                </div>
              </div>

              <button
                onClick={handleContinueToBooking}
                disabled={selectedSeats.length === 0}
                className="w-full mt-6 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Continue to Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SeatSelectionPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SeatSelectionContent />
    </Suspense>
  );
}