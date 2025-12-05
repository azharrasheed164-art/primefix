import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-3 cursor-pointer">
            {/* Custom PF Logo SVG representation */}
            <div className="h-10 w-10 relative">
               <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
                  <path d="M5 5 H30 V12 H12 V18 H25 V25 H12 V35 H5 V5 Z" fill="#C59E57" /> 
                  <path d="M15 10 H35 V17 H22 V23 H32 V30 H22 V40 H15 V10 Z" fill="#A67C33" style={{mixBlendMode: 'multiply'}} opacity="0.8"/>
                  <rect x="2" y="2" width="36" height="36" rx="2" stroke="#C59E57" strokeWidth="2" fill="none"/>
               </svg>
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-xl font-extrabold text-slate-900 leading-none tracking-tight">PRIMEFIX</span>
              <span className="text-[11px] font-bold text-[#C59E57] tracking-[0.2em] uppercase leading-none mt-0.5">CONSTRUCTION</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/about-us" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">About Us</Link>
            <Link to="/services" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Services</Link>
            <Link to="/how-we-work" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">How We Work</Link>
            <Link to="/testimonials" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Testimonials</Link>
            <Link to="/contact-us" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-colors shadow-md">
              Get Free Consultation
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg h-screen">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button onClick={() => handleNavigation('/about-us')} className="block w-full text-left px-3 py-4 border-b border-gray-50 rounded-md text-lg font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50">About Us</button>
            <button onClick={() => handleNavigation('/services')} className="block w-full text-left px-3 py-4 border-b border-gray-50 rounded-md text-lg font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50">Services</button>
            <button onClick={() => handleNavigation('/how-we-work')} className="block w-full text-left px-3 py-4 border-b border-gray-50 rounded-md text-lg font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50">How We Work</button>
            <button onClick={() => handleNavigation('/testimonials')} className="block w-full text-left px-3 py-4 border-b border-gray-50 rounded-md text-lg font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50">Testimonials</button>
            <button onClick={() => handleNavigation('/team')} className="block w-full text-left px-3 py-4 border-b border-gray-50 rounded-md text-lg font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50">Team</button>
            <div className="px-3 py-6">
                <button onClick={() => handleNavigation('/contact-us')} className="w-full bg-blue-600 hover:bg-blue-700 text-white px-5 py-4 rounded-md text-lg font-semibold transition-colors shadow-md">
                Get Free Consultation
                </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;