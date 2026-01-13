import React from 'react';
import { Cpu, Cloud, ShieldCheck, TrendingUp } from 'lucide-react';

const TrustStrip = () => {
  const features = [
    {
      id: 1,
      icon: <Cpu className="w-8 h-8 md:w-10 md:h-10 text-blue-900" />,
      text: "Technology-First Platform",
    },
    {
      id: 2,
      icon: <Cloud className="w-8 h-8 md:w-10 md:h-10 text-orange-500" />,
      text: "Cloud-Ready Infrastructure",
    },
    {
      id: 3,
      icon: <ShieldCheck className="w-8 h-8 md:w-10 md:h-10 text-blue-900" />,
      text: "Secure & Reliable Systems",
    },
    {
      id: 4,
      icon: <TrendingUp className="w-8 h-8 md:w-10 md:h-10 text-orange-500" />,
      text: "Designed to Scale",
    },
  ];

  return (
    <section className="w-full bg-white py-8 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid Layout: Mobile pe 2 columns, Desktop pe 4 columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
          
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="flex flex-col items-center justify-center gap-3 group cursor-default"
            >
              {/* Icon Container with Hover Animation */}
              <div className="p-3 bg-blue-50 rounded-full transition-transform duration-300 group-hover:scale-110 group-hover:bg-blue-100">
                {feature.icon}
              </div>
              
              {/* Text */}
              <h3 className="text-sm md:text-base font-bold text-gray-800 leading-tight">
                {feature.text}
              </h3>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default TrustStrip;