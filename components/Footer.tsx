import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, ChevronRight, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-slate-300 pt-16 pb-8 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
                {/* Custom PF Logo SVG representation for Footer */}
                <div className="h-10 w-10 relative">
                   <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
                      <path d="M5 5 H30 V12 H12 V18 H25 V25 H12 V35 H5 V5 Z" fill="#C59E57" /> 
                      <path d="M15 10 H35 V17 H22 V23 H32 V30 H22 V40 H15 V10 Z" fill="#A67C33" style={{mixBlendMode: 'multiply'}} opacity="0.8"/>
                      <rect x="2" y="2" width="36" height="36" rx="2" stroke="#C59E57" strokeWidth="2" fill="none"/>
                   </svg>
                </div>
                <div className="flex flex-col justify-center">
                    <span className="text-2xl font-extrabold text-white leading-none tracking-tight">PRIMEFIX</span>
                    <span className="text-[10px] font-bold text-[#C59E57] tracking-[0.2em] uppercase leading-none mt-1">CONSTRUCTION</span>
                </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Your trusted partner for reliable, skilled, and detail-driven trade and construction services across the UK.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-slate-700 hover:bg-blue-600 p-2 rounded-full transition-colors text-white">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="bg-slate-700 hover:bg-blue-600 p-2 rounded-full transition-colors text-white">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="bg-slate-700 hover:bg-blue-600 p-2 rounded-full transition-colors text-white">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="bg-slate-700 hover:bg-blue-600 p-2 rounded-full transition-colors text-white">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about-us' },
                { name: 'Services', path: '/services' },
                { name: 'How We Work', path: '/how-we-work' },
                { name: 'Why Choose Us', path: '/about-us' }, // Mapped to About Us or could be anchor
                { name: 'Testimonials', path: '/testimonials' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm">
                    <ChevronRight className="h-4 w-4 text-orange-500" /> {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
            <ul className="space-y-3">
              {[
                  { name: 'Construction & Renovations', slug: 'construction-renovations' },
                  { name: 'Plumbing Work', slug: 'plumbing-work' },
                  { name: 'Electrical Work', slug: 'electrical-work' },
                  { name: 'Gas Work', slug: 'gas-work' },
                  { name: 'Boiler Heating', slug: 'boiler-heating' },
                  { name: 'Plaster Work', slug: 'plaster-work' }
              ].map((item) => (
                <li key={item.slug}>
                  <Link to={`/services/${item.slug}`} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm">
                    <ChevronRight className="h-4 w-4 text-orange-500" /> {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <Phone className="h-5 w-5 text-blue-500 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold">24/7 Emergency</p>
                  <a href="tel:+447470799095" className="text-white font-bold hover:text-blue-400 transition-colors cursor-pointer block">+44 7470 799095</a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 text-blue-500 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold">Email Us</p>
                  <a href="mailto:info@primefixconstruction.com" className="text-white text-sm hover:text-blue-400 transition-colors cursor-pointer block">info@primefixconstruction.com</a>
                </div>
              </li>
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-blue-500 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold">Coverage</p>
                  <p className="text-white text-sm">Serving All UK Areas</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2025 Refine Core Private Limited. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link to="/faq" className="hover:text-white transition-colors">FAQs</Link>
            <Link to="/contact-us" className="hover:text-white transition-colors">Contact</Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;