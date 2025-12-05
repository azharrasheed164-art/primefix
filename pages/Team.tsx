import React from 'react';

const Team: React.FC = () => {
  return (
    <div className="pt-10">
        <div className="bg-slate-900 py-16 mb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Our Experts</h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    Meet the certified professionals dedicated to delivering excellence.
                </p>
            </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 text-center">
            <p className="text-slate-600 text-lg">Our team page is currently being updated with our latest qualified staff members.</p>
        </div>
    </div>
  );
};

export default Team;