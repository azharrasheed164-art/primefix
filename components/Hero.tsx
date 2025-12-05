import React from 'react';
import { Check, Phone, ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full bg-slate-50 overflow-hidden">
        {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-slate-100/50 z-0 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 shadow-sm mb-6 w-fit">
              <div className="bg-green-500 rounded-full p-0.5">
                <Check className="h-3 w-3 text-white" />
              </div>
              <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">24/7 Emergency Support</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              Expert Trade Services <span className="text-blue-600">Built to Last</span>
            </h1>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg text-left">
              From emergency repairs to complete renovations, get reliable plumbing, electrical, gas, heating, and construction services across the UK—delivered by certified professionals with transparent pricing.
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 w-full">
              {[
                { title: "Fixed-Price Quotes", sub: "No hidden charges" },
                { title: "Certified Tradesmen", sub: "Fully qualified experts" },
                { title: "UK-Wide Coverage", sub: "Serving all areas" },
                { title: "10+ Years Experience", sub: "Trusted by thousands" }
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 bg-green-100 rounded-md p-1">
                    <Check className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-500">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 w-full sm:w-auto">
              <Link to="/contact-us" className="flex items-center justify-center gap-2 bg-[#0B1221] hover:bg-blue-800 text-white px-8 py-4 rounded-md font-bold text-lg shadow-lg shadow-blue-900/20 transition-all duration-300 transform hover:scale-105">
                Get Your Free Quote <ArrowRight className="h-5 w-5" />
              </Link>
              <a href="tel:+447470799095" className="flex items-center justify-center gap-2 bg-[#0B1221] hover:bg-blue-800 text-white border-2 border-[#0B1221] px-8 py-4 rounded-md font-bold text-lg shadow-sm transition-all duration-300 transform hover:scale-105">
                <Phone className="h-5 w-5" /> +44 7470 799095
              </a>
            </div>
            
            {/* Mobile Image REMOVED as per latest request */}
            
            <div className="flex items-center gap-2 text-xs text-slate-500 text-left">
                <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse flex-shrink-0"></div>
                <p>Free consultation • No obligation • Same-day emergency service available</p>
            </div>
          </div>

          {/* Right Image - Desktop Only */}
          <div className="hidden lg:block relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=2070" 
                alt="Modern Kitchen Renovation" 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
              />
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg flex items-center gap-4 max-w-xs">
                <div className="bg-green-500 rounded-full p-3 flex-shrink-0">
                    <Clock className="h-6 w-6 text-white" />
                </div>
                <div>
                    <h4 className="text-lg font-bold text-slate-900 leading-tight">24/7</h4>
                    <p className="text-sm text-slate-600">Emergency Support</p>
                </div>
              </div>
            </div>
            
            {/* Decorative background blobs */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;