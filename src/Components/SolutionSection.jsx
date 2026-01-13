import React from 'react';
import { Layout, Clock, MapPin, Smartphone, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

// NOTE: Apni UI screenshots yahan import karna
// import dashboardImg from '../assets/solution/dashboard-ui.jpg'; 
// import mobileAppImg from '../assets/solution/mobile-ui.jpg';

const SolutionSection = () => {
  
  const features = [
    {
      id: 1,
      icon: <Layout className="w-6 h-6 text-blue-600" />,
      title: "Centralized Bookings",
      desc: "Manage all trips & tickets in one dashboard."
    },
    {
      id: 2,
      icon: <Clock className="w-6 h-6 text-orange-500" />,
      title: "Real-time Availability",
      desc: "Live updates on seats and schedules."
    },
    {
      id: 3,
      icon: <MapPin className="w-6 h-6 text-blue-600" />,
      title: "Location-aware",
      desc: "Smart suggestions based on your GPS."
    },
    {
      id: 4,
      icon: <Smartphone className="w-6 h-6 text-orange-500" />,
      title: "Web & Mobile Access",
      desc: "Seamless experience across all devices."
    },
  ];

  return (
    <section className="w-full bg-white py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* LEFT SIDE: Images (UI & Diagram) */}
          <div className="w-full lg:w-1/2 relative">
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50 rounded-full blur-3xl -z-10"></div>

            {/* Main Image: Platform Overview / Dashboard */}
            <div className="relative z-10 rounded-xl shadow-2xl border border-gray-200 overflow-hidden bg-white">
              {/* Replace src with {dashboardImg} */}
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" 
                alt="Travel Platform Dashboard UI" 
                className="w-full h-auto object-cover"
              />
               {/* Mock Browser Header (Optional for look) */}
               <div className="absolute top-0 left-0 w-full h-6 bg-gray-100 border-b flex items-center px-2 gap-1">
                 <div className="w-2 h-2 rounded-full bg-red-400"></div>
                 <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                 <div className="w-2 h-2 rounded-full bg-green-400"></div>
               </div>
            </div>

            {/* Floating Image: Booking Flow UI (Mobile) */}
            <div className="absolute -bottom-12 -right-4 md:-right-8 w-1/3 z-20 rounded-[2rem] border-8 border-gray-900 shadow-2xl overflow-hidden bg-black">
              {/* Replace src with {mobileAppImg} */}
              <img 
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop" 
                alt="Mobile Booking App" 
                className="w-full h-full object-cover opacity-90"
              />
            </div>
          </div>

          {/* RIGHT SIDE: Text Content */}
          <div className="w-full lg:w-1/2 space-y-8 mt-12 lg:mt-0">
            <div className="space-y-4">
              <span className="text-orange-500 font-bold tracking-wider text-sm uppercase">
                The Future of Travel
              </span>
              
              <h2 className="text-3xl md:text-5xl font-bold text-blue-900 leading-tight">
                Our Digital <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                  Travel Solution
                </span>
              </h2>

              <p className="text-lg text-gray-600 leading-relaxed">
                We are building a unified, cloud-based travel platform that connects travelers, operators, and services in one seamless experience. Say goodbye to fragmented systems.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.id} className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 mt-1 p-2 bg-gray-50 rounded-lg group-hover:bg-blue-50 transition-colors">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 text-lg">{feature.title}</h4>
                    <p className="text-sm text-gray-500 leading-snug">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button (Optional) */}
            <div className="pt-4">
              <Link to={"/technology"} className="flex items-center gap-2 text-blue-700 font-bold hover:gap-4 transition-all duration-300">
                Learn more about our tech <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SolutionSection;