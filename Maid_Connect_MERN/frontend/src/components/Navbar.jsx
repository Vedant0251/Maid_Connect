import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 text-indigo-600 font-bold text-xl">
          <img src="/assets/plug.png" alt="Maid Connect Logo" className="w-8 h-8" />
          <span>Maid Connect</span>
        </Link>
        <div className="space-x-6 flex items-center">
          <Link to="/" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Home</Link>
          <Link to="/register-maid" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Register as Maid</Link>
          <Link to="/book-service" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Book Service</Link>
          <Link to="/admin-dashboard" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">Admin Panel</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
