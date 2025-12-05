import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Plane } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Close menu when a link is clicked (for mobile)
  const closeMenu = () => {
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Tour By Duration', path: '/tour-by-duration' },
    { name: 'Golden Triangle Tour', path: '/golden-triangle' },
    { name: 'Rajasthan Tour', path: '/rajasthan-tour' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
              {/* Logo Icon Placeholder */}
              <div className="text-blue-900">
                <Plane size={32} className="transform -rotate-45 text-orange-500" />
              </div>
              
              {/* Company Name */}
              <div className="flex flex-col">
                <h1 className="text-xl md:text-2xl font-bold text-blue-900 leading-tight">
                  FLY EXPLORE
                </h1>
                <span className="text-[10px] md:text-xs font-semibold text-gray-500 tracking-wider">
                  TRAVELTECH PVT LTD
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm lg:text-base font-semibold transition-colors duration-300 relative group py-2 
                  ${isActive 
                    ? 'text-blue-900 border-b-4 border-red-600' 
                    : 'text-gray-700 hover:text-blue-900'
                  }`
                }
              >
                {link.name}
                {/* Hover Underline Animation (Optional stylistic touch) */}
                <span className="absolute bottom-0 left-0 w-0 h-1 bg-red-600 transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100"></span>
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-blue-900 hover:text-orange-500 focus:outline-none transition duration-300"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu (Slide down) */}
      <div
        className={`md:hidden bg-white border-t border-gray-100 absolute w-full transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100 shadow-lg' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-base font-medium transition duration-300
                ${isActive 
                  ? 'bg-blue-50 text-blue-900 border-l-4 border-red-600' 
                  : 'text-gray-700 hover:bg-gray-50 hover:text-orange-500'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;