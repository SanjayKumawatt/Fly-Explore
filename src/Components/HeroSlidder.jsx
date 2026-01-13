import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react'; 
import { Link } from 'react-router-dom'; // Link import kiya navigation ke liye

import img1 from "../assets/hero/img1.webp";
import img2 from "../assets/hero/img2.jpg";
import img3 from "../assets/hero/img3.jpg";

const slides = [
  { id: 1, url: img1 },
  { id: 2, url: img2 },
  { id: 3, url: img3 },
];

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
  };
  
  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000); 
    return () => clearInterval(slideInterval);
  }, [currentIndex]);

  return (
    <div className="relative h-[60vh] md:h-[85vh] w-full overflow-hidden font-sans">
      
      {/* Slide Images */}
      <div 
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <div 
            key={slide.id} 
            className="min-w-full h-full bg-cover bg-center relative"
            style={{ backgroundImage: `url(${slide.url})` }}
          />
        ))}
      </div>

      {/* --- TEXT OVERLAY SECTION --- */}
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4 z-10">
        <div className="max-w-4xl space-y-8 animate-fade-in-up">
          
          {/* Heading */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-lg">
            Building Smart, <span className="text-orange-500">Cloud-Powered</span> <br className="hidden md:block" />
            Travel Experiences
          </h1>

          {/* Subheading */}
          <p className="text-gray-200 text-sm md:text-xl md:max-w-2xl mx-auto font-medium drop-shadow-md">
            A technology-driven travel platform simplifying booking, mobility, and trip management.
          </p>

          {/* Button - Single & Clickable */}
          <div className="flex justify-center">
            <Link 
              to="/contact" 
              className="px-10 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg border border-transparent"
            >
              Contact Us
            </Link>
          </div>

        </div>
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute top-1/2 left-4 z-20 transform -translate-y-1/2 p-3 bg-black/30 text-white rounded-full hover:bg-black/60 transition-colors duration-200 focus:outline-none backdrop-blur-sm"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button 
        onClick={nextSlide}
        className="absolute top-1/2 right-4 z-20 transform -translate-y-1/2 p-3 bg-black/30 text-white rounded-full hover:bg-black/60 transition-colors duration-200 focus:outline-none backdrop-blur-sm"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
      
      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 shadow-md ${
              index === currentIndex ? 'bg-orange-500 scale-125' : 'bg-white/60 hover:bg-white'
            }`}
          />
        ))}
      </div>

    </div>
  );
};

export default ImageSlider;