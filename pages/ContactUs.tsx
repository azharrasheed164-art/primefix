import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const ContactUs: React.FC = () => {
  return (
    <div className="bg-white pt-10 pb-20">
      <div className="bg-slate-900 py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Contact Us</h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                Get in touch for a free quote, emergency support, or to discuss your next project. We are here to help 24/7.
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Information */}
            <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Get In Touch</h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                    Our team is ready to assist you with any inquiries or emergency requirements. Reach out to us via phone or email, or fill out the form to get started.
                </p>

                <div className="space-y-6">
                    <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
                        <div className="bg-blue-600 p-3 rounded-full flex-shrink-0 text-white">
                            <Phone className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg">24/7 Emergency</h3>
                            <a href="tel:+447470799095" className="text-blue-600 font-bold text-xl hover:underline">+44 7470 799095</a>
                            <p className="text-slate-500 text-sm mt-1">Available round-the-clock</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
                         <div className="bg-blue-600 p-3 rounded-full flex-shrink-0 text-white">
                            <Mail className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg">Email Us</h3>
                            <a href="mailto:info@primefixconstruction.com" className="text-slate-700 hover:text-blue-600 transition-colors">info@primefixconstruction.com</a>
                            <p className="text-slate-500 text-sm mt-1">We reply within 24 hours</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
                         <div className="bg-blue-600 p-3 rounded-full flex-shrink-0 text-white">
                            <MapPin className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg">Coverage</h3>
                            <p className="text-slate-700">Serving All UK Areas</p>
                            <p className="text-slate-500 text-sm mt-1">Prompt local service</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Send Us a Message</h2>
                <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                            <input type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="John Doe" />
                        </div>
                        <div>
                            <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-1">Phone Number</label>
                            <input type="tel" id="phone" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="+44 7000 000000" />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                        <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="john@example.com" />
                    </div>

                    <div>
                        <label htmlFor="service" className="block text-sm font-semibold text-slate-700 mb-1">Service Required</label>
                        <select id="service" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white">
                            <option value="">Select a service</option>
                            <option value="construction">Construction & Renovations</option>
                            <option value="electrical">Electric Work</option>
                            <option value="plumbing">Plumbing Work</option>
                            <option value="plastering">Plaster Work</option>
                             <option value="wooden">Wooden Ceiling Work</option>
                            <option value="gas">Gas Work</option>
                            <option value="heating">Boiler Heating</option>
                            <option value="painting">Painting</option>
                            <option value="flooring">Flooring</option>
                            <option value="emergency">Emergency Repair</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1">Message</label>
                        <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none" placeholder="Tell us about your project..."></textarea>
                    </div>

                    <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-0.5">
                        Get Free Quote
                    </button>
                    <p className="text-center text-xs text-slate-500 mt-4">By submitting this form, you agree to our privacy policy.</p>
                </form>
            </div>

        </div>
      </div>
    </div>
  );
};

export default ContactUs;