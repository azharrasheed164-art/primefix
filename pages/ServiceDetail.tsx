import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Phone } from 'lucide-react';
import TransformCTA from '../components/TransformCTA';

const serviceData: Record<string, { title: string; description: string; image: string; features: string[] }> = {
  "construction-renovations": {
    title: "Construction & Renovations",
    description: "Our comprehensive construction and renovation services are designed to transform your property. From structural alterations and extensions to complete home remodeling, we manage the entire process with precision and expertise.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2070",
    features: ["House Extensions", "Loft Conversions", "Kitchen & Bathroom Remodeling", "Structural Alterations", "Project Management"]
  },
  "electrical-work": {
    title: "Electric Work",
    description: "Safety and compliance are paramount in our electrical services. Our NICEIC certified electricians handle everything from full rewiring and fuse board upgrades to lighting installation and emergency fault finding.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=2069",
    features: ["Full House Rewiring", "Fuse Board Upgrades", "Lighting Installation", "EICR Certificates", "Emergency Fault Finding"]
  },
  "plumbing-work": {
    title: "Plumbing Work",
    description: "From leaky taps to complex pipework installations, our expert plumbers provide reliable solutions. We handle emergency repairs, bathroom installations, and drainage issues efficiently.",
    image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=2062",
    features: ["Leak Detection & Repair", "Bathroom Installations", "Pipework Replacement", "Drainage Solutions", "Tap & Shower Repair"]
  },
  "plaster-work": {
    title: "Plaster Work",
    description: "Achieve the perfect finish with our professional plastering services. We specialise in skimming, rendering, dry lining, and plasterboarding to prepare your walls for decoration.",
    image: "https://images.unsplash.com/photo-1620610738686-218797f2231c?auto=format&fit=crop&q=80&w=2070",
    features: ["Skimming", "Rendering (Internal & External)", "Dry Lining", "Plasterboarding", "Coving"]
  },
  "wooden-ceiling-work": {
    title: "Wooden Ceiling Work",
    description: "Add character and warmth to your space with our bespoke wooden ceiling services. We design and install false ceilings, wooden paneling, and decorative beams.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=2069",
    features: ["False Ceiling Installation", "Wooden Paneling", "Decorative Beams", "Acoustic Solutions", "Ceiling Repairs"]
  },
  "gas-work": {
    title: "Gas Work",
    description: "Our Gas Safe registered engineers ensure your gas appliances are installed and maintained safely. We offer safety certificates, leak detection, and cooker installations.",
    image: "https://images.unsplash.com/photo-1507494924047-60b8ee826ca9?auto=format&fit=crop&q=80&w=1973",
    features: ["Gas Safety Certificates (CP12)", "Gas Leak Detection", "Cooker & Hob Installation", "Pipework Upgrades", "Appliance Servicing"]
  },
  "boiler-heating": {
    title: "Boiler Heating",
    description: "Keep your home warm with our expert heating services. We install high-efficiency boilers, repair central heating systems, and provide annual servicing to prevent breakdowns.",
    image: "https://images.unsplash.com/photo-1517646287309-48b52e052308?auto=format&fit=crop&q=80&w=2070",
    features: ["Boiler Installation", "Central Heating Repair", "Annual Servicing", "Radiator Installation", "Power Flushing"]
  },
  "painting": {
    title: "Painting",
    description: "Transform your interiors and exteriors with our professional painting services. We use premium paints and meticulous preparation techniques for a flawless, long-lasting finish.",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=2070",
    features: ["Interior Painting", "Exterior Painting", "Wallpaper Hanging", "Woodwork Painting", "Surface Preparation"]
  },
  "flooring": {
    title: "Flooring",
    description: "We install a wide range of flooring options to suit your style and budget. From solid hardwood and engineered wood to durable laminate and luxury vinyl tiles.",
    image: "https://images.unsplash.com/photo-1581858726768-758a0331908f?auto=format&fit=crop&q=80&w=2070",
    features: ["Hardwood Flooring", "Laminate Installation", "Tiling", "Vinyl Flooring", "Floor Sanding & Refinishing"]
  }
};

const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? serviceData[slug] : null;

  if (!service) {
    return (
        <div className="py-20 text-center">
            <h1 className="text-2xl font-bold mb-4">Service Not Found</h1>
            <Link to="/services" className="text-blue-600 hover:underline">Back to Services</Link>
        </div>
    );
  }

  return (
    <div>
        <div className="bg-slate-900 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                 <Link to="/services" className="inline-flex items-center text-slate-400 hover:text-white mb-6 transition-colors">
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back to Services
                 </Link>
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">{service.title}</h1>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div>
                    <div className="rounded-2xl overflow-hidden shadow-2xl mb-8">
                        <img src={service.image} alt={service.title} className="w-full h-auto object-cover" />
                    </div>
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">Expert {service.title}</h2>
                    <p className="text-slate-600 text-lg leading-relaxed mb-8">
                        {service.description}
                    </p>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-4">What We Offer</h3>
                    <ul className="space-y-4 mb-8">
                        {service.features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                                <span className="text-slate-700 font-medium">{feature}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl">
                        <h4 className="font-bold text-slate-900 mb-2">Need this service?</h4>
                        <p className="text-slate-600 mb-4 text-sm">Contact us today for a free, fixed-price quotation.</p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/contact-us" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-bold text-sm shadow-md transition-colors text-center">
                                Get a Quote
                            </Link>
                            <a href="tel:+447470799095" className="flex items-center justify-center gap-2 text-slate-700 font-bold hover:text-blue-600 transition-colors border border-slate-300 bg-white px-6 py-3 rounded-md">
                                <Phone className="h-4 w-4" /> Call Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <TransformCTA />
    </div>
  );
};

export default ServiceDetail;