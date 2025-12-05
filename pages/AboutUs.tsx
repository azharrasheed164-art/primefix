import React from 'react';
import WhyChooseUs from '../components/WhyChooseUs';
import { CheckCircle } from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <div className="pt-10">
      <div className="bg-slate-900 py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">About PrimeFix Construction</h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                Building trust through quality workmanship, transparency, and dedication to excellence since our inception.
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                    At PrimeFix Construction, our mission is simple: to provide UK homeowners and businesses with reliable, high-quality trade and construction services they can count on. We believe in transparency, fair pricing, and getting the job done right the first time.
                </p>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                    With over 10 years of experience, we have built a reputation for excellence. Whether it's a 24/7 emergency repair or a complex renovation project, our team of certified professionals approaches every task with the same level of dedication and care.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {['Fully Certified Team', '10+ Years Experience', 'Nationwide Coverage', '24/7 Availability', 'Fixed Price Quotes', 'Satisfaction Guaranteed'].map((item) => (
                        <div key={item} className="flex items-center gap-2">
                            <CheckCircle className="h-5 w-5 text-blue-600" />
                            <span className="font-medium text-slate-800">{item}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2070" alt="Construction Team" className="w-full h-full object-cover" />
            </div>
        </div>
      </div>

      <WhyChooseUs />
    </div>
  );
};

export default AboutUs;