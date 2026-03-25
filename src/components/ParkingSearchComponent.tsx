import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ParkingSpot, SearchFilters } from '../types';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const ParkingSearchComponent: React.FC = () => {
  const [filters, setFilters] = useState<SearchFilters>({
    location: '',
    availability: true,
    priceRange: { min: 0, max: 100 },
  });
  const [results, setResults] = useState<ParkingSpot[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(null);
  const { isAuthenticated } = useAuth();

  const handleSearch = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API_URL}/parking/search`, {
        params: {
          location: filters.location,
          availability: filters.availability,
          minPrice: filters.priceRange.min,
          maxPrice: filters.priceRange.max,
        },
      });
      setResults(response.data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="search" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Find Your Parking Spot
          </h2>
          <p className="text-xl text-gray-600">
            Search for available parking spaces in your area
          </p>
        </div>

        {/* Search Filters */}
        <div className="bg-gray-50 p-8 rounded-lg mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <input
                type="text"
                value={filters.location}
                onChange={(e) =>
                  setFilters({ ...filters, location: e.target.value })
                }
                placeholder="Enter city or address"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Min Price ($/hr)
              </label>
              <input
                type="number"
                value={filters.priceRange.min}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    priceRange: {
                      ...filters.priceRange,
                      min: Number(e.target.value),
                    },
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Price ($/hr)
              </label>
              <input
                type="number"
                value={filters.priceRange.max}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    priceRange: {
                      ...filters.priceRange,
                      max: Number(e.target.value),
                    },
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Availability
              </label>
              <select
                value={filters.availability ? 'available' : 'all'}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    availability: e.target.value === 'available',
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              >
                <option value="available">Available Only</option>
                <option value="all">All Spots</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleSearch}
            disabled={isLoading || !filters.location}
            className="w-full bg-primary-500 text-white py-3 rounded-lg hover:bg-primary-600 transition font-bold disabled:opacity-50"
          >
            {isLoading ? 'Searching...' : 'Search Parking Spots'}
          </button>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {results.map((spot) => (
            <div
              key={spot.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer"
              onClick={() => setSelectedSpot(spot)}
            >
              <div className="h-40 bg-gradient-to-r from-primary-400 to-primary-600 flex items-center justify-center">
                <svg
                  className="w-20 h-20 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {spot.location}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{spot.address}</p>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-sm text-gray-600">Price</p>
                    <p className="text-2xl font-bold text-primary-600">
                      ${spot.price}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Available</p>
                    <p className="text-2xl font-bold text-green-600">
                      {spot.availableSpots}/{spot.totalSpots}
                    </p>
                  </div>
                </div>
                <div className="flex items-center mb-4">
                  <span className="text-yellow-400">★</span>
                  <span className="ml-1 font-bold text-gray-900">
                    {spot.rating.toFixed(1)}
                  </span>
                </div>
                <button
                  disabled={!isAuthenticated || spot.availableSpots === 0}
                  className="w-full bg-primary-500 text-white py-2 rounded-lg hover:bg-primary-600 transition font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {!isAuthenticated
                    ? 'Login to Book'
                    : spot.availableSpots === 0
                    ? 'Fully Booked'
                    : 'Book Now'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Spot Modal */}
        {selectedSpot && (
          <BookingModal
            spot={selectedSpot}
            onClose={() => setSelectedSpot(null)}
          />
        )}
      </div>
    </section>
  );
};

interface BookingModalProps {
  spot: ParkingSpot;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ spot, onClose }) => {
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();

  const handleBook = async () => {
    if (!user) return;

    setIsLoading(true);
    try {
      await axios.post(`${API_URL}/bookings/create`, {
        userId: user.id,
        parkingSpotId: spot.id,
        startTime,
        endTime,
      });
      alert('Booking confirmed!');
      onClose();
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Booking failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-96 p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Book Parking</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{spot.location}</h3>
          <p className="text-gray-600 mb-4">{spot.address}</p>
          <div className="bg-primary-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Price</p>
            <p className="text-3xl font-bold text-primary-600">${spot.price}/hr</p>
          </div>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start Time
            </label>
            <input
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              End Time
            </label>
            <input
              type="datetime-local"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              required
            />
          </div>

          <button
            type="button"
            onClick={handleBook}
            disabled={isLoading || !startTime || !endTime}
            className="w-full bg-primary-500 text-white py-2 rounded-lg hover:bg-primary-600 transition font-bold disabled:opacity-50"
          >
            {isLoading ? 'Booking...' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ParkingSearchComponent;
