'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Home() {
  const [formData, setFormData] = useState({
    departureCity: '',
    arrivalCity: '',
    date: ''
  });
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Add form validation
    
    const params = new URLSearchParams({
      departureCity: formData.departureCity,
      arrivalCity: formData.arrivalCity,
      date: formData.date
    });
    
    router.push(`/buses?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6 relative">
        <div className="absolute top-4 right-4">
          <Link 
            href="/swagger-ui"
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            title="View API Documentation"
          >
            API Docs
          </Link>
        </div>
        
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Bus Booking System
        </h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="departureCity" className="block text-sm font-medium text-gray-700 mb-1">
              From
            </label>
            <input
              type="text"
              id="departureCity"
              value={formData.departureCity}
              onChange={(e) => setFormData({ ...formData, departureCity: e.target.value })}
              className="w-full px-3 py-2 border text-gray-600 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter departure city"
              required
            />
          </div>

          <div>
            <label htmlFor="arrivalCity" className="block text-sm font-medium text-gray-700 mb-1">
              To
            </label>
            <input
              type="text"
              id="arrivalCity"
              value={formData.arrivalCity}
              onChange={(e) => setFormData({ ...formData, arrivalCity: e.target.value })}
              className="w-full px-3 py-2 border text-gray-600 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter arrival city"
              required
            />
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
              Date of Travel
            </label>
            <input
              type="date"
              id="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-3 py-2 border text-gray-600 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          >
            Search Buses
          </button>
        </form>
      </div>
    </div>
  );
}
