import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bus, Menu, X, Home, MapPin, Navigation, PhoneCall } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: MapPin, label: 'Platform Buses', path: '/platform-buses' },
    { icon: Navigation, label: 'Track Buses', path: '/route-selection' },
  ];

  return (
    <>
      <nav className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsMenuOpen(true)}
                className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <Menu size={24} />
              </button>
              <Link to="/" className="flex items-center space-x-2">
                <Bus size={24} />
                <span className="font-bold text-xl">JustBUSiT</span>
              </Link>
            </div>
            <div className="flex space-x-4">
              <Link to="/" className="hover:text-blue-200">Home</Link>
              <Link to="/platform-buses" className="hover:text-blue-200">Platform Buses</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Sliding Menu Panel */}
      <div className={`fixed inset-0 z-50 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsMenuOpen(false)} />
        <div className="absolute inset-y-0 left-0 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out">
          <div className="p-6">
            <div className="flex items-center justify-between mb-8">
              <span className="text-xl font-bold text-gray-800">Menu</span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-gray-600" />
              </button>
            </div>
            
            <div className="space-y-4">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </Link>
              ))}
              
              <div className="pt-4 mt-4 border-t">
                <div className="flex items-center space-x-3 p-3 text-green-700">
                  <PhoneCall size={20} />
                  <span>1800-123-4567</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;