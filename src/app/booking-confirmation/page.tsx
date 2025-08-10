'use client';

import { useState, useEffect, Suspense, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { PassengerDetails, BusDetails, Gender } from '@/types';

function BookingConfirmationContent() {
  const searchParams = useSearchParams();
  const busId = searchParams.get('busId');
  const seats = useMemo(() => {
    return searchParams.get('seats')?.split(',').map(Number) || [];
  }, [searchParams]);
  
  const [bus] = useState<BusDetails | null>(null);
  const [passengers, setPassengers] = useState<PassengerDetails[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (busId) {
      // TODO: Fetch bus details from API
      console.log('Fetching bus details for confirmation:', busId);
    }
    
    // Initialize passenger forms based on number of seats
    const initialPassengers = seats.map(() => ({
      name: '',
      age: 0,
      gender: Gender.MALE
    }));
    setPassengers(initialPassengers);
  }, [busId, seats]);

  
  const handlePassengerChange = (index: number, field: keyof PassengerDetails, value: string | number) => {
   // TODO: Handle passenger details change
  };

  const handleConfirmBooking = async () => {
   // TODO: Implement booking confirmation logic
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold mb-6 text-gray-900">Booking Confirmation</h1>
          
          <div className="flex gap-6">
            {/* Passenger Details Form */}
            <div className="w-2/3 bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Passenger Details</h2>
              
              <div className="space-y-6">
                {passengers.map((passenger, index) => (
                  <div key={index} className="border-b pb-4 last:border-b-0">
                    <h3 className="font-medium mb-3 text-gray-800">Passenger {index + 1} (Seat {seats[index]})</h3>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={passenger.name}
                          onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Enter full name"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Age
                        </label>
                        <input
                          type="number"
                          value={passenger.age || ''}
                          onChange={(e) => handlePassengerChange(index, 'age', parseInt(e.target.value) || 0)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Age"
                          min="1"
                          max="120"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Gender
                        </label>
                        <select
                          value={passenger.gender}
                          onChange={(e) => handlePassengerChange(index, 'gender', e.target.value as Gender)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value={Gender.MALE}>Male</option>
                          <option value={Gender.FEMALE}>Female</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking Summary */}
            <div className="w-1/3 bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Booking Summary</h3>
              
              {/* TODO: Display bus details */}
              <div className="space-y-3 mb-6">
                <div>
                  <span className="text-sm text-gray-700">Bus:</span>
                  <p className="font-medium text-gray-800">{bus?.name || 'Bus details loading...'}</p>
                </div>
                
                <div>
                  <span className="text-sm text-gray-700">Selected Seats:</span>
                  <p className="font-medium text-gray-800">{seats.join(', ')}</p>
                </div>
                
                <div>
                  <span className="text-sm text-gray-700">Number of Passengers:</span>
                  <p className="font-medium text-gray-800">{passengers.length}</p>
                </div>
                
                <div className="border-t pt-3">
                  <span className="text-sm text-gray-700">Total Amount:</span>
                  <p className="text-lg font-bold text-green-600">
                    ₹{seats.length * (bus?.price || 0)}
                  </p>
                </div>
              </div>

              <button
                onClick={handleConfirmBooking}
                disabled={isLoading}
                className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
              >
                {isLoading ? 'Confirming...' : 'Confirm Booking'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingConfirmationPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BookingConfirmationContent />
    </Suspense>
  );
}