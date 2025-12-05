import React from 'react';
import HowWeWork from '../components/HowWeWork';

const HowWeWorkPage: React.FC = () => {
  return (
    <div className="pt-10">
        <div className="bg-slate-900 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Our Process</h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    Simple, transparent, and efficient. Here is how we deliver excellence from start to finish.
                </p>
            </div>
        </div>
      <HowWeWork />
    </div>
  );
};

export default HowWeWorkPage;