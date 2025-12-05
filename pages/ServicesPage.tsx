import React from 'react';
import Services from '../components/Services';

const ServicesPage: React.FC = () => {
  return (
    <div className="pt-10">
        <div className="bg-slate-900 py-16 mb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Our Professional Services</h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    Explore our comprehensive range of construction and trade services designed to meet all your property needs.
                </p>
            </div>
        </div>
        <Services />
    </div>
  );
};

export default ServicesPage;