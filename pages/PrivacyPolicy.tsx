import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="pt-10">
        <div className="bg-slate-900 py-12 mb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
            </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 prose prose-slate">
            <p>Last updated: January 2025</p>
            <p>At PrimeFix Construction (operated by Refine Core Private Limited), we respect your privacy and are committed to protecting your personal data.</p>
            {/* Content would go here */}
            <p className="text-slate-600">This page contains standard privacy policy placeholders.</p>
        </div>
    </div>
  );
};

export default PrivacyPolicy;