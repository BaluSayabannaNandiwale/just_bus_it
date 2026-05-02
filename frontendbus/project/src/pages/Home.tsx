import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Navigation, PhoneCall } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-8 relative min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-12">Welcome to JustBUSiT</h1>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/platform-buses')}
          className="flex flex-col items-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"
        >
          <MapPin size={48} className="text-blue-600 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Bus Platforms</h2>
          <p className="text-gray-600 text-center">
            View all buses currently available at different platforms
          </p>
        </button>

        <button
          onClick={() => navigate('/route-selection')}
          className="flex flex-col items-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"
        >
          <Navigation size={48} className="text-blue-600 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Track Buses</h2>
          <p className="text-gray-600 text-center">
            Track buses and find routes between destinations
          </p>
        </button>
      </div>

      <div className="absolute bottom-8 right-8">
        <div className="flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow">
          <PhoneCall size={20} />
          <span className="font-semibold">24/7 Helpline: 1800-123-4567</span>
        </div>
      </div>
    </div>
  );
};

export default Home;