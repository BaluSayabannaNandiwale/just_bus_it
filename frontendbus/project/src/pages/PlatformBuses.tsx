import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bus, Navigation } from 'lucide-react';

const PlatformBuses = () => {
  const navigate = useNavigate();
  const [city, setCity] = useState('');
  const [showBuses, setShowBuses] = useState(false);

  const dummyBuses = [
    { id: 1, number: 'B101', destination: 'Central Station', departure: '10:30 AM' },
    { id: 2, number: 'B102', destination: 'Airport', departure: '10:45 AM' },
    { id: 3, number: 'B103', destination: 'Shopping Mall', departure: '11:00 AM' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowBuses(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto mb-8">
        <button
          onClick={() => navigate('/route-selection')}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2 shadow-md"
        >
          <Navigation size={20} />
          Select Your Route
        </button>
      </div>

      <h1 className="text-3xl font-bold text-center mb-8">City Buses</h1>
      
      <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Enter city name"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
        >
          <Search size={20} />
          Search Buses
        </button>
      </form>

      {showBuses && (
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-semibold mb-4">Available Buses</h2>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bus Number</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Destination</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Departure</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {dummyBuses.map((bus) => (
                    <tr key={bus.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Bus size={20} className="text-blue-600 mr-2" />
                          {bus.number}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{bus.destination}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{bus.departure}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => navigate('/route-selection')}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          Select
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlatformBuses;