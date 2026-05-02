import React from 'react';
import { useLocation } from 'react-router-dom';
import { Clock, MapPin, Bus } from 'lucide-react';

interface LocationState {
  from: string;
  to: string;
}

const AvailableBuses = () => {
  const location = useLocation();
  const { from, to } = location.state as LocationState;

  const dummyBuses = [
    {
      id: 1,
      number: 'B201',
      departure: '11:30 AM',
      arrival: '12:45 PM',
      stops: 5,
      fare: 25,
      available: 32
    },
    {
      id: 2,
      number: 'B202',
      departure: '12:00 PM',
      arrival: '1:15 PM',
      stops: 4,
      fare: 30,
      available: 15
    },
    {
      id: 3,
      number: 'B203',
      departure: '12:30 PM',
      arrival: '1:45 PM',
      stops: 6,
      fare: 22,
      available: 45
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MapPin className="text-blue-600" size={24} />
              <div>
                <p className="text-sm text-gray-500">From</p>
                <p className="font-semibold">{from}</p>
              </div>
            </div>
            <div className="flex-1 border-t-2 border-dashed mx-4 border-gray-300"></div>
            <div className="flex items-center space-x-2">
              <MapPin className="text-blue-600" size={24} />
              <div>
                <p className="text-sm text-gray-500">To</p>
                <p className="font-semibold">{to}</p>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-6">Available Buses</h2>
        
        <div className="space-y-4">
          {dummyBuses.map((bus) => (
            <div key={bus.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Bus size={24} className="text-blue-600" />
                  <h3 className="text-xl font-semibold">Bus {bus.number}</h3>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  {bus.available} seats available
                </span>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-gray-500 text-sm">Departure</p>
                  <div className="flex items-center space-x-1">
                    <Clock size={16} className="text-gray-400" />
                    <p>{bus.departure}</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-gray-500 text-sm">Arrival</p>
                  <div className="flex items-center space-x-1">
                    <Clock size={16} className="text-gray-400" />
                    <p>{bus.arrival}</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-gray-500 text-sm">Stops</p>
                  <p>{bus.stops} stops</p>
                </div>
                
                <div>
                  <p className="text-gray-500 text-sm">Fare</p>
                  <p>₹{bus.fare}</p>
                </div>
              </div>
              
              <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AvailableBuses;