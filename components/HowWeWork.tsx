import React from 'react';

const HowWeWork: React.FC = () => {
  const steps = [
    {
      num: 1,
      title: "Consultation & Planning",
      text: "We begin with an on-site or virtual assessment, followed by a clear, fixed-price quotation tailored to your project needs.",
      color: "bg-blue-600"
    },
    {
      num: 2,
      title: "Quality Tradesmen & Materials",
      text: "Our certified experts handle every task using durable, high-grade materials for reliable and long-lasting results.",
      color: "bg-cyan-500"
    },
    {
      num: 3,
      title: "Seamless Build & Renovation",
      text: "We coordinate all trades—plumbers, electricians, carpenters, plasterers—to deliver efficient, clean completion.",
      color: "bg-green-500"
    },
    {
      num: 4,
      title: "Emergency & Repair Service",
      text: "For sudden leaks, power failures, or urgent issues, our 24/7 team is ready to minimise damage and restore safety.",
      color: "bg-amber-400"
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">How We Work</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Our streamlined process ensures quality results, clear communication, and on-time project completion
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
              <div className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-6 shadow-md`}>
                {step.num}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;