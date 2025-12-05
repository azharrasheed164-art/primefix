import React from 'react';
import { Clock, ShieldCheck, Award, Tag, ArrowRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const WhyChooseUs: React.FC = () => {
  return (
    <section className="bg-slate-800 py-20 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mobile Header */}
        <div className="lg:hidden mb-10">
            <span className="bg-slate-700 text-slate-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">Why Choose PrimeFix</span>
            <h2 className="text-3xl font-bold mb-4">Professional Service You Can Trust</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
                We combine expertise, transparency, and customer-focused values to deliver construction and trade services that exceed expectations every time.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Image Section */}
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl border-4 border-slate-700">
              <img 
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=2070" 
                alt="Professional Tradesman" 
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating Badge */}
             <div className="absolute -bottom-6 -right-6 lg:-right-10 bg-white text-slate-900 p-4 rounded-lg shadow-xl flex items-center gap-4 max-w-[200px] z-10">
                <div className="bg-green-500 rounded-full p-2 flex-shrink-0">
                    <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                    <h4 className="text-xl font-bold">10+</h4>
                    <p className="text-xs font-semibold text-slate-500">Years Experience</p>
                </div>
            </div>
          </div>

          {/* Right Content Section */}
          <div>
            <div className="hidden lg:block mb-8">
                 <span className="bg-slate-700 text-slate-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">Why Choose PrimeFix</span>
                 <h2 className="text-4xl font-bold mb-6">Professional Service You Can Trust</h2>
                 <p className="text-slate-300 text-lg leading-relaxed">
                 We combine expertise, transparency, and customer-focused values to deliver construction and trade services that exceed expectations every time.
                 </p>
            </div>

            <div className="space-y-6">
                {/* Feature 1 */}
                <div className="bg-slate-700/50 p-4 rounded-lg flex gap-4 hover:bg-slate-700 transition-colors">
                    <div className="bg-blue-500 h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-1">24/7 Emergency Support</h3>
                        <p className="text-slate-300 text-sm">Round-the-clock assistance for urgent plumbing, gas, electrical, and heating problems.</p>
                    </div>
                </div>

                 {/* Feature 2 */}
                 <div className="bg-slate-700/50 p-4 rounded-lg flex gap-4 hover:bg-slate-700 transition-colors">
                    <div className="bg-green-500 h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Award className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-1">Certified Expert Tradesmen</h3>
                        <p className="text-slate-300 text-sm">Skilled, experienced, and certified professionals who guarantee expert workmanship.</p>
                    </div>
                </div>

                 {/* Feature 3 */}
                 <div className="bg-slate-700/50 p-4 rounded-lg flex gap-4 hover:bg-slate-700 transition-colors">
                    <div className="bg-cyan-500 h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <ShieldCheck className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-1">Unwavering Quality Assurance</h3>
                        <p className="text-slate-300 text-sm">Premium materials combined with precise workmanship for durable, valuable results.</p>
                    </div>
                </div>

                 {/* Feature 4 */}
                 <div className="bg-slate-700/50 p-4 rounded-lg flex gap-4 hover:bg-slate-700 transition-colors">
                    <div className="bg-amber-400 h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Tag className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-1">Transparent & Affordable Pricing</h3>
                        <p className="text-slate-300 text-sm">Upfront, detailed quotations with no hidden charges—quality work that fits your budget.</p>
                    </div>
                </div>
            </div>

            <div className="mt-8">
                 <Link to="/about-us" className="bg-white text-slate-900 hover:bg-gray-100 px-6 py-3 rounded-md font-bold text-sm shadow-md transition-colors inline-flex items-center gap-2">
                    Learn More About Us <ArrowRight className="h-4 w-4" />
                 </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;