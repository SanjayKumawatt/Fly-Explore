import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Zap, DollarSign, Headset, CheckCircle, 
  Rocket, Target, Globe, TrendingUp, Users // New Icons Imported
} from 'lucide-react';

// Images (Ensure these paths are correct in your project)
import img1 from "../assets/hero/img1.webp";
import img2 from "../assets/ourtop/img8.png";
import img3 from "../assets/ourtop/img2.png";
import img4 from "../assets/ourtop/img9.png";
import img5 from "../assets/about/img1.jpg";
import img6 from "../assets/about/img2.jpg";

// --- COMPANY DETAILS ---
const companyName = "FLY EXPLORE TRAVELTECH PRIVATE LIMITED";
const companyAddress = "Shop No. Fa - 152 Galaxy, Diamond Plaza, Greater, Gautam Buddha Nagar, Uttar Pradesh, India, 201318";

// Why Choose Us features data
const features = [
  { 
    icon: Zap, 
    title: "ATTRACTIVE PACKAGES", 
    description: "Regularly customized travel plans designed to excite travelers." 
  },
  { 
    icon: DollarSign, 
    title: "COST EFFICIENT SERVICES", 
    description: "Provides highly efficient services at very competitive prices." 
  },
  { 
    icon: Headset, 
    title: "CUSTOMER SERVICE GUARANTEE", 
    description: "Our outstanding customer service ensures prompt attention to needs." 
  },
  { 
    icon: CheckCircle, 
    title: "100% SATISFACTION", 
    description: "Our company provides 100% customer satisfaction and trip priority." 
  },
];

// Image data for the page
const images = {
  heroBg: img1, 
  leftStack1: img2,
  leftStack2: img3,
  leftStack3: img4,
  aboutImg1: img5,
  aboutImg2: img6,
};

const AboutPage = () => {
  return (
    <div className="bg-white font-sans">
      
      {/* 1. HERO SECTION (Header with Title) */}
      <div
        className="relative h-64 w-full overflow-hidden bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url(${images.heroBg})`,
          backgroundPosition: "center",
        }}
      >
        {/* <div className="absolute inset-0 bg-black bg-opacity-40"></div> */}
        <div className="relative z-10 flex flex-col justify-center items-center h-full text-white">
          <h1 className="text-4xl md:text-5xl font-bold tracking-wider drop-shadow-md">About Us</h1>
          <div className="flex space-x-2 text-sm mt-3 font-medium">
            <NavLink to="/" className="hover:text-orange-400 transition-colors">Home</NavLink>
            <span>/</span>
            <span>About</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN CONTENT GRID */}
      <div className="relative grid grid-cols-1 lg:grid-cols-4 min-h-[1000px]">
        
        {/* LEFT SIDEBAR (Sticky - Dark Blue Background) */}
        <div className="hidden lg:block lg:col-span-1 bg-blue-900 relative overflow-hidden">
          <div className="sticky top-0 p-8 space-y-6 h-screen flex flex-col justify-center">
            
            <div className="relative w-full rounded-lg overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <img src={images.leftStack1} alt="Travel Destination 1" className="w-full h-48 object-cover"/>
            </div>
            <div className="relative w-full rounded-lg overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <img src={images.leftStack2} alt="Travel Destination 2" className="w-full h-48 object-cover"/>
            </div>
            <div className="relative w-full rounded-lg overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <img src={images.leftStack3} alt="Travel Destination 3" className="w-full h-48 object-cover"/>
            </div>

          </div>
        </div>
        
        {/* RIGHT CONTENT (About Text & Why Choose) */}
        <div className="lg:col-span-3 py-16 px-4 sm:px-8 md:px-12">
            
          {/* --- SECTION 2.1: TOP ABOUT TEXT & IMAGE --- */}
          <div className="max-w-4xl mx-auto mb-16">
            
            <p className="text-xl text-center text-orange-500 mb-2 font-medium">Learn about us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-10">About Company</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
              {/* Text Left */}
              <div className="md:col-span-3 space-y-4 text-gray-600 text-justify">
                <p className="text-lg font-semibold text-gray-800 mb-4">
                  <span className="text-blue-900">{companyName}</span> is dedicated to creating personal travel experiences that go beyond the basic one day sightseeing tours.
                </p>
                <div className="text-sm font-medium text-gray-700 border-l-4 border-red-600 pl-4 py-1 bg-gray-50 rounded-r">
                   Address: {companyAddress}
                </div>
                <p>
                  We are a reliable and certified Destination Tour Operator and Travel Agent in Uttar Pradesh. We are offering a wide range of custom tourism services. {companyName} is registered under the Ministry of Corporate Affairs, dedicated to fulfilling every client's travel dream within budget.
                </p>
              </div>

              {/* Image Right (Top) */}
              <div className="md:col-span-2 relative group">
                <img 
                  src={images.aboutImg1} 
                  alt="About Us Team" 
                  className="w-full h-auto rounded-lg shadow-xl border-4 border-white group-hover:shadow-2xl transition-shadow duration-300" 
                />
              </div>
            </div>

          </div>

          {/* --- SECTION 2.2: BOTTOM ABOUT TEXT & IMAGE (Zig-Zag) --- */}
          <div className="max-w-4xl mx-auto mb-20">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
              
              {/* Image Left (Bottom) - Order 2 on mobile, 1 on desktop */}
              <div className="md:col-span-2 relative order-1 md:order-1 group">
                <img 
                  src={images.aboutImg2} 
                  alt="Travel Experience" 
                  className="w-full h-auto rounded-lg shadow-xl border-4 border-white group-hover:shadow-2xl transition-shadow duration-300" 
                />
              </div>
              
              {/* Text Right - Order 1 on mobile, 2 on desktop */}
              <div className="md:col-span-3 space-y-4 text-gray-600 order-2 md:order-2 text-justify">
                <p>
                  We offer a wide range of custom tourism services covering all aspects related to travel and tourism. This includes booking hotel rooms, local guides, transportation, tour packages, creating personalized travel sessions, and cab booking services. We take care to look into all the legalities, so our guests can enjoy their trip without any hassle.
                </p>
                <p className="border-l-4 border-orange-500 pl-4 py-2 italic text-gray-700 bg-orange-50 rounded-r">
                  Our professional and friendly staff provide proper support, always ready to help you plan your next great adventure. We believe travelling the Indian subcontinent is about having an unforgettable experience.
                </p>
              </div>

            </div>
          </div>

          {/* --- [NEW] SECTION 2.5: STARTUP STORY & MISSION --- */}
          {/* Maine ye naya section add kiya hai bina purana hataye */}
          <div className="max-w-4xl mx-auto mb-20 space-y-12">

            {/* Our Story Block */}
            <div className="bg-blue-50 p-8 rounded-xl border-l-4 border-blue-900 shadow-sm">
              <h3 className="text-2xl font-bold text-blue-900 mb-4 flex items-center">
                <Rocket className="w-6 h-6 mr-3 text-orange-500" /> Our Story
              </h3>
              <p className="text-gray-700 leading-relaxed text-justify">
                We started this travel tech startup to solve real-world challenges in booking, mobility, and travel management.
                By combining technology with practical travel needs, we aim to modernize how people plan and experience travel.
              </p>
            </div>

            {/* Mission & Vision Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Mission */}
              <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-orange-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">Our Mission</h4>
                <p className="text-gray-600 text-sm">
                  To build reliable, scalable, and user-friendly travel technology that simplifies mobility for everyone.
                </p>
              </div>

              {/* Vision */}
              <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-blue-900" />
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">Our Vision</h4>
                <p className="text-gray-600 text-sm">
                  To become a trusted digital travel platform supporting travelers and operators across multiple regions.
                </p>
              </div>
            </div>

            {/* Startup Stage & Team */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-200 pt-8">
              <div className="flex gap-4 items-start">
                <TrendingUp className="w-10 h-10 text-green-500 flex-shrink-0 bg-green-50 p-2 rounded-lg" />
                <div>
                  <h4 className="text-lg font-bold text-gray-800 mb-1">Startup Stage</h4>
                  <p className="text-gray-600 text-sm">
                    We are an early-stage startup actively developing our core platform and preparing for market launch.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <Users className="w-10 h-10 text-blue-600 flex-shrink-0 bg-blue-50 p-2 rounded-lg" />
                <div>
                  <h4 className="text-lg font-bold text-gray-800 mb-1">Our Team</h4>
                  <p className="text-gray-600 text-sm">
                    Our team combines experience in travel operations, technology, and digital platforms.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <div className="max-w-6xl mx-auto mt-20 text-center bg-gray-50 p-8 rounded-xl shadow-inner">
            <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-12 uppercase">
              Why Choose <span className="text-orange-500">FLY EXPLORE TRAVELTECH</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="flex flex-col items-center p-6 bg-white border border-gray-100 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="p-3 bg-blue-50 rounded-full mb-4">
                    <feature.icon className="w-8 h-8 text-blue-900" />
                  </div>
                  <h4 className="text-sm font-bold text-gray-800 mb-2 uppercase tracking-wide">{feature.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AboutPage;