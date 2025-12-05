import React from 'react';
import { Hammer, Wrench, Zap, Flame, PaintRoller, Layers, ArrowRight, Grid, Droplets } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  slug: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, color, slug }) => (
  <div className="bg-white border border-gray-100 rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 group">
    <div className={`w-14 h-14 rounded-lg ${color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 text-sm leading-relaxed mb-6">{description}</p>
    <Link to={`/services/${slug}`} className="inline-flex items-center text-blue-600 font-semibold text-sm hover:underline">
      Learn More <ArrowRight className="ml-1 h-4 w-4" />
    </Link>
  </div>
);

const Services: React.FC = () => {
  const services = [
    {
      icon: <Hammer className="h-7 w-7 text-white" />,
      title: "Construction & Renovations",
      description: "Complete home and commercial construction services—including full remodeling, structural upgrades, and property revitalisation.",
      color: "bg-blue-500",
      slug: "construction-renovations"
    },
    {
      icon: <Zap className="h-7 w-7 text-white" />,
      title: "Electric Work",
      description: "Certified wiring, lighting installations, fuse board upgrades, safety inspections, and fault-finding by qualified electrical engineers.",
      color: "bg-amber-400",
      slug: "electrical-work"
    },
    {
      icon: <Wrench className="h-7 w-7 text-white" />,
      title: "Plumbing Work",
      description: "Expert installations, repairs, and maintenance for all plumbing systems, hot water cylinders, pressure issues, and drainage solutions.",
      color: "bg-cyan-500",
      slug: "plumbing-work"
    },
    {
      icon: <PaintRoller className="h-7 w-7 text-white" />,
      title: "Plaster Work",
      description: "Professional skimming, rendering, and premium plastering services with expert preparation and flawless finishing.",
      color: "bg-purple-500",
      slug: "plaster-work"
    },
     {
      icon: <Grid className="h-7 w-7 text-white" />,
      title: "Wooden Ceiling Work",
      description: "Custom wooden ceiling installations and repairs, bringing warmth and elegance to your residential or commercial space.",
      color: "bg-orange-600",
      slug: "wooden-ceiling-work"
    },
    {
      icon: <Flame className="h-7 w-7 text-white" />,
      title: "Gas Work",
      description: "Safe gas installation, leak checks, and system maintenance by certified Gas Safe engineers ensuring your safety.",
      color: "bg-red-500",
      slug: "gas-work"
    },
    {
      icon: <Droplets className="h-7 w-7 text-white" />,
      title: "Boiler Heating",
      description: "Comprehensive boiler servicing, installation, and central heating repairs to keep your home warm and efficient.",
      color: "bg-green-500",
      slug: "boiler-heating"
    },
    {
      icon: <PaintRoller className="h-7 w-7 text-white" />,
      title: "Painting",
      description: "High-quality interior and exterior painting services with meticulous attention to detail and premium finishes.",
      color: "bg-blue-600",
      slug: "painting"
    },
    {
      icon: <Layers className="h-7 w-7 text-white" />,
      title: "Flooring",
      description: "Installation of hardwood, laminate, tile, and vinyl flooring, providing durable and stylish foundations for your rooms.",
      color: "bg-orange-500",
      slug: "flooring"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Complete Trade & Construction Services
          </h2>
          <p className="text-lg text-slate-600">
            From emergency repairs to full-scale renovations, our certified experts deliver quality workmanship that lasts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/services" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-bold text-sm shadow-md transition-colors inline-flex items-center gap-2">
            View All Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;