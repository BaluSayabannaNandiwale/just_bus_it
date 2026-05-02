import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PlatformBuses from './pages/PlatformBuses';
import RouteSelection from './pages/RouteSelection';
import AvailableBuses from './pages/AvailableBuses';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/platform-buses" element={<PlatformBuses />} />
          <Route path="/route-selection" element={<RouteSelection />} />
          <Route path="/available-buses" element={<AvailableBuses />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;