import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import img from "../assets/hero/img2.jpg";

// Image variable
const WELCOME_IMAGE_URL = img;

const WelcomeSection = () => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        
        {/* 1. Left Column (Image with Email Box) */}
        <div className="relative h-[400px] md:h-[500px] w-full rounded-lg overflow-hidden shadow-xl group">
          <img
            src={WELCOME_IMAGE_URL}
            alt="Welcome to FLY EXPLORE TRAVELTECH"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          
          {/* Floating Contact Box (Over Image) */}
          <div className="absolute bottom-6 left-6 bg-white p-5 rounded-lg shadow-2xl transition-transform duration-300 group-hover:scale-105 max-w-[90%]">
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
              CONTACT US
            </p>
            <a 
              href="mailto:support@flyexplore.in"
              className="flex items-center mt-2 text-lg md:text-xl font-bold text-gray-800 hover:text-blue-900 transition-colors break-all"
            >
              <Mail className="w-5 h-5 mr-3 text-orange-500 flex-shrink-0" />
              support@flyexplore.in
            </a>
          </div>
        </div>

        {/* 2. Right Column (Text Content & Button) */}
        <div className="flex flex-col justify-center">
          
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6 leading-tight">
            Welcome To <br />
            <span className="text-orange-500">FLY EXPLORE TRAVELTECH</span> PVT LTD
          </h2>
          
          <p className="text-base text-gray-600 leading-relaxed mb-4 text-justify">
            FLY EXPLORE TRAVELTECH is dedicated to creating personal travel experiences that go beyond the basic one day sightseeing tours. Each itinerary has a special focus and most of our local guides are employed with us.
          </p>
          
          <p className="text-base text-gray-600 leading-relaxed mb-8 text-justify">
            All of them are also college educated and experts in the field of focus or region. We believe visiting the Indian subcontinent is about more than just going on vacation - it's about having an unforgettable experience.
          </p>

          {/* Book Now Button */}
          <div className="flex">
            <Link
              to="/contact"
              className="px-8 py-3 bg-red-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-900 transition-colors duration-300 transform hover:-translate-y-1"
            >
              BOOK WITH US NOW
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WelcomeSection;