import React from 'react';
import { 
  Award, 
  ThumbsUp, 
  Mountain, 
  Users, 
  Landmark, 
  Car 
} from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "5000+ Tour Packages",
      description: "Explore our vast selection of curated tour packages to suit every taste."
    },
    {
      icon: <ThumbsUp className="w-8 h-8" />,
      title: "100% Satisfied Customers",
      description: "Our commitment ensures every journey is smooth and memorable."
    },
    {
      icon: <Mountain className="w-8 h-8" />,
      title: "1000+ Adventures",
      description: "We offer thrilling adventure sports and unique local activities."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "500+ Group Tours",
      description: "Specialized packages for groups, corporate travel, and family trips."
    },
    {
      icon: <Landmark className="w-8 h-8" />,
      title: "1000+ Heritage Sites",
      description: "Dedicated tours covering India's rich history and cultural heritage."
    }
  ];

  return (
    <section className="py-16 bg-[#FDFDFB]"> {/* Light cream background like image */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading Section */}
        <div className="flex justify-center items-center mb-16">
          <div className="flex items-baseline gap-1">
            {/* Boxed 'W' */}
            <div className="border-2 border-blue-600 px-3 py-1 rounded-sm">
              <span className="text-3xl md:text-4xl font-bold text-blue-600">W</span>
            </div>
            <span className="text-3xl md:text-4xl font-normal text-blue-600">
              hy Choose Us
            </span>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center group"
            >
              {/* Icon Circle */}
              <div className="w-20 h-20 rounded-full border-2 border-green-500 flex items-center justify-center mb-6 text-green-600 transition-transform duration-300 group-hover:scale-110 group-hover:bg-green-50">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-sm md:text-base font-bold text-green-900 mb-3 h-10 flex items-center justify-center">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-xs md:text-sm text-gray-500 leading-relaxed px-2">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;