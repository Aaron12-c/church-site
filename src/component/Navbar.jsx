import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/image.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Sermons', path: '/sermons' },
    { name: 'Partnership', path: '/partnership' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-gray-900 shadow-lg sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link to="/" className="shrink-0 flex items-center group">
              <img
                src={logo}
                alt="Harvest Worship House Logo"
                className="h-10 w-auto md:h-12 lg:h-14 object-contain filter brightness-110"
              />
              <div className="ml-3 md:ml-4">
                <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-white group-hover:text-gray-200 transition-colors">
                  Harvest Worship House
                </h1>
                <p className="text-xs md:text-sm text-gray-300 font-medium">
                  A Place of Worship & Fellowship
                </p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-1 lg:space-x-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm lg:text-base font-medium transition-all duration-200 ${
                  isActive(item.path)
                    ? 'text-white bg-gray-800 shadow-inner'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* CTA Button */}
            <Link
              to="/contact"
              className="ml-4 px-5 py-2.5 lg:px-6 lg:py-3 bg-amber-600 text-white text-sm lg:text-base font-semibold rounded-lg hover:bg-amber-700 transition-colors duration-200 shadow-md hover:shadow-lg hover:scale-105 transform"
            >
              Join Our Worship
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-amber-500 transition-colors"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-7 w-7" />
              ) : (
                <Menu className="block h-7 w-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700 shadow-xl">
          <div className="px-2 pt-2 pb-4 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive(item.path)
                    ? 'text-white bg-gray-700'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* Mobile CTA Button */}
            <div className="px-3 pt-4">
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center px-4 py-3.5 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 transition-colors shadow-md active:scale-95 transform"
              >
                Join Worship Today
              </Link>
            </div>

            {/* Additional mobile info */}
            <div className="px-4 pt-4 mt-4 border-t border-gray-700">
              <div className="text-sm text-gray-400">
                <p className="font-medium">Service Times:</p>
                <p className="mt-1">Sunday: 9 AM & 11 AM</p>
                <p>Wednesday: 7 PM</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;