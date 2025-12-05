import React from 'react';

const FAQ: React.FC = () => {
  return (
    <div className="pt-10">
         <div className="bg-slate-900 py-16 mb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Frequently Asked Questions</h1>
            </div>
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-8">
            {[
                { q: "Do you charge for quotes?", a: "No, all our quotes are free and come with no obligation." },
                { q: "Are you insured?", a: "Yes, we hold full public liability insurance for your peace of mind." },
                { q: "Do you offer emergency services?", a: "Yes, we operate a 24/7 emergency service for plumbing, electrical, and gas issues." },
                { q: "What areas do you cover?", a: "We have a network of professionals serving all major areas across the UK." }
            ].map((item, i) => (
                <div key={i} className="bg-white border border-gray-200 p-6 rounded-lg">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.q}</h3>
                    <p className="text-slate-600">{item.a}</p>
                </div>
            ))}
        </div>
    </div>
  );
};

export default FAQ;