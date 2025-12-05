import React from 'react';

const TermsOfService: React.FC = () => {
  return (
    <div className="pt-10">
        <div className="bg-slate-900 py-12 mb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-white">Terms of Service</h1>
            </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 prose prose-slate">
            <p>Last updated: January 2025</p>
            <p>Please read these terms and conditions carefully before using Our Service.</p>
            {/* Content would go here */}
             <p className="text-slate-600">This page contains standard terms of service placeholders.</p>
        </div>
    </div>
  );
};

export default TermsOfService;