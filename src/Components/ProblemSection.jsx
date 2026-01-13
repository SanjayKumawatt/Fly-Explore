import React from 'react';
import { XCircle, AlertTriangle } from 'lucide-react';

// NOTE: Apni images yahan import kar lena
import confusedTravelerImg from '../assets/problem/img1.avif'; // Example path
import brokenSystemImg from '../assets/problem/img1.avif';   // Example path

const ProblemSection = () => {
  return (
    <section className="w-full bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* LEFT SIDE: Text Content */}
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="inline-block px-3 py-1 bg-red-100 text-red-600 rounded-full text-xs font-bold tracking-wider uppercase">
              Current Challenges
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 leading-tight">
              The Problem with <br />
              <span className="text-red-600">Traditional Travel Systems</span>
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed">
              Travel booking and mobility services remain fragmented and inefficient. 
              The industry is stuck in the past, making simple journeys complicated.
            </p>

            {/* Problem Points List */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100 transition-transform hover:-translate-y-1">
                <div className="flex-shrink-0 mt-1">
                  <XCircle className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Unreliable Transport</h4>
                  <p className="text-sm text-gray-500">Users face cancellations and delays without prior notice.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100 transition-transform hover:-translate-y-1">
                <div className="flex-shrink-0 mt-1">
                  <AlertTriangle className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Lack of Transparency</h4>
                  <p className="text-sm text-gray-500">Hidden costs and unclear booking flows frustrate travelers.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100 transition-transform hover:-translate-y-1">
                <div className="flex-shrink-0 mt-1">
                  <XCircle className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Outdated Systems</h4>
                  <p className="text-sm text-gray-500">Legacy software that doesn't scale with modern demands.</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Image Composition */}
          <div className="w-full lg:w-1/2 relative mt-8 lg:mt-0">
            {/* Background Decor Element */}
            <div className="absolute -top-4 -right-4 w-2/3 h-2/3 bg-orange-100 rounded-2xl -z-0"></div>

            {/* Image 1: Confused Traveler (Main Large Image) */}
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
              {/* Placeholder: Replace 'src' with {confusedTravelerImg} */}
              <img 
                src="https://images.unsplash.com/photo-1599689018449-399c158564a5?q=80&w=2069&auto=format&fit=crop" 
                alt="Confused Traveler at Airport" 
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Image 2: Broken Flow (Floating Overlay Image) */}
            <div className="absolute -bottom-10 -left-6 w-3/5 z-20 rounded-xl overflow-hidden shadow-2xl border-4 border-white transform rotate-3 hover:rotate-0 transition-transform duration-300">
               {/* Placeholder: Replace 'src' with {brokenSystemImg} */}
              <img 
                src="https://images.unsplash.com/photo-1555421689-d68471e189f2?q=80&w=2070&auto=format&fit=crop" 
                alt="Broken Code or System" 
                className="w-full h-auto object-cover"
              />
              {/* Optional: Overlay text for context */}
              <div className="absolute inset-0 bg-red-900/20 flex items-center justify-center">
                 <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded">SYSTEM ERROR</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProblemSection;