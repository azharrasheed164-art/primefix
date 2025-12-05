import React from 'react';
import { Hammer, ArrowRight, Phone, CheckCircle, Clock, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const TransformCTA: React.FC = () => {
  return (
    <section className="bg-blue-600 text-white py-20 relative overflow-hidden">
        {/* Background Gradient & Pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
            
            <div className="inline-flex items-center justify-center p-4 bg-blue-500/50 rounded-full mb-8 backdrop-blur-sm">
                <Hammer className="h-8 w-8 text-white" />
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                Transform Your Space with Expert Craftsmanship
            </h2>

            <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                Get a free, no-obligation consultation and fixed-price quote for your construction or trade project today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                <Link to="/contact-us" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-md font-bold text-lg shadow-lg transition-colors inline-flex items-center justify-center gap-2">
                    Get Your Free Quote Now <ArrowRight className="h-5 w-5" />
                </Link>
                <a href="tel:+447470799095" className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-md font-bold text-lg transition-colors inline-flex items-center justify-center gap-2">
                   <Phone className="h-5 w-5" /> Call +44 7470 799095
                </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-blue-400/50">
                <div className="flex flex-col items-center">
                    <div className="bg-white/20 p-2 rounded-full mb-3">
                        <CheckCircle className="h-6 w-6" />
                    </div>
                    <h4 className="font-bold text-lg">Free Consultation</h4>
                    <p className="text-blue-100 text-sm">No obligation quote</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="bg-white/20 p-2 rounded-full mb-3">
                        <Clock className="h-6 w-6" />
                    </div>
                    <h4 className="font-bold text-lg">24/7 Emergency</h4>
                    <p className="text-blue-100 text-sm">Always available</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="bg-white/20 p-2 rounded-full mb-3">
                        <Settings className="h-6 w-6" />
                    </div>
                    <h4 className="font-bold text-lg">10+ Years Experience</h4>
                    <p className="text-blue-100 text-sm">Trusted by thousands</p>
                </div>
            </div>

        </div>
    </section>
  );
};

export default TransformCTA;