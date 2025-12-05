import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const ReadyToStart: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Image */}
          <div className="w-full lg:w-1/2">
            <div className="rounded-2xl overflow-hidden shadow-xl h-64 md:h-96 w-full">
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2070" 
                alt="Construction Site Planning" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Ready to Start Your Project?</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Whether it's a small repair or a full-scale renovation, we're here to deliver professional, reliable service with transparent pricing and expert craftsmanship.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <Link to="/contact-us" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-bold text-sm shadow-md transition-colors inline-flex items-center gap-2">
                Get Your Free Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about-us" className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-md font-bold text-sm transition-colors">
                Learn More
              </Link>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-lg p-6 flex items-start gap-4">
              <div className="bg-blue-600 rounded-full p-2 mt-1">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Need Urgent Assistance?</p>
                <a href="tel:+447470799095" className="text-2xl font-bold text-slate-900 hover:text-blue-700 block transition-colors">+44 7470 799095</a>
                <p className="text-xs text-slate-600 mt-1">Available 24/7 for emergencies</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ReadyToStart;