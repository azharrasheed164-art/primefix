import React from 'react';
import { Star } from 'lucide-react';

const TestimonialsPage: React.FC = () => {
  const testimonials = [
    { name: "Sarah J.", location: "London", text: "PrimeFix saved the day when our boiler broke down in winter. They arrived within 2 hours and fixed it on the spot. Highly recommended!", stars: 5 },
    { name: "Mike T.", location: "Manchester", text: "We hired them for a full kitchen renovation. The craftsmanship is outstanding and the team was professional throughout.", stars: 5 },
    { name: "Emily R.", location: "Birmingham", text: "Professional, clean, and on budget. The electrical work they did for our office extension passed inspection with flying colors.", stars: 5 },
    { name: "David L.", location: "Bristol", text: "Had a plumbing emergency at 3 AM. They answered immediately and the plumber was courteous and efficient.", stars: 5 },
    { name: "James K.", location: "Leeds", text: "Great experience with their plastering team. Walls look like glass. Very happy with the finish.", stars: 4 },
    { name: "Lisa M.", location: "Liverpool", text: "Transparent pricing and no hidden costs. A refreshing change from other tradespeople I've used.", stars: 5 }
  ];

  return (
    <div className="pt-10 bg-slate-50 min-h-screen">
        <div className="bg-slate-900 py-16 mb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Client Testimonials</h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    Don't just take our word for it. See what our satisfied customers across the UK have to say.
                </p>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {testimonials.map((t, i) => (
                    <div key={i} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex gap-1 mb-4">
                            {[...Array(5)].map((_, idx) => (
                                <Star key={idx} className={`h-5 w-5 ${idx < t.stars ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                            ))}
                        </div>
                        <p className="text-slate-600 mb-6 italic">"{t.text}"</p>
                        <div>
                            <p className="font-bold text-slate-900">{t.name}</p>
                            <p className="text-sm text-slate-500">{t.location}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default TestimonialsPage;