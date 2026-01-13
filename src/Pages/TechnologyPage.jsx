import React from 'react';
import { Cloud, Server, ShieldCheck, BarChart3, Cpu, Database, Network, Lock } from 'lucide-react';

import img1 from "../assets/hero/img1.webp";

const images = {
  heroBg: img1,
}

const TechnologyPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">

      {/* 1. HERO SECTION: Tech Themed */}
      <section className="relative  text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{
          backgroundImage: `url(${images.heroBg})`,
          backgroundPosition: "center",
        }}
      >
        {/* Decorative Background Elements */}
        <div className='absolute inset-0 bg-black/40 '></div>


        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-800 border border-blue-700 text-blue-200 text-xs font-bold tracking-widest uppercase mb-6">
            <Cpu className="w-4 h-4" />
            Core Infrastructure
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            Built on <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">Modern Cloud Tech</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Our platform supports scalability, security, and high performance through a modular, cloud-native architecture.
          </p>
        </div>
      </section>

      {/* 2. TECHNOLOGY OVERVIEW (Intro) */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">Technology Overview</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Our platform is built on a modern, cloud-based technology foundation that supports scalability, security, and performance.
            We use a modular system design that allows us to adapt quickly as user demand and platform capabilities grow.
          </p>
          <div className="h-1 w-24 bg-orange-500 mx-auto rounded-full"></div>
        </div>
      </section>

      {/* 3. CORE PILLARS (Grid Layout) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

          {/* Card 1: Cloud-Based Infrastructure */}
          <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
            <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
              <Cloud className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Cloud-Based Infrastructure</h3>
            <p className="text-gray-600 mb-6">
              The platform operates on cloud infrastructure to ensure maximum uptime and flexibility. Cloud systems allow us to focus on product innovation without managing physical servers.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center text-sm font-medium text-gray-700">
                <Network className="w-4 h-4 text-orange-500 mr-3" /> High availability
              </li>
              <li className="flex items-center text-sm font-medium text-gray-700">
                <Network className="w-4 h-4 text-orange-500 mr-3" /> Elastic scalability
              </li>
              <li className="flex items-center text-sm font-medium text-gray-700">
                <Network className="w-4 h-4 text-orange-500 mr-3" /> Cost efficiency
              </li>
              <li className="flex items-center text-sm font-medium text-gray-700">
                <Network className="w-4 h-4 text-orange-500 mr-3" /> Reliable performance during peak usage
              </li>
            </ul>
          </div>

          {/* Card 2: Scalable System Design */}
          <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
            <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300">
              <Server className="w-8 h-8 text-orange-500 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Scalable System Design</h3>
            <p className="text-gray-600 mb-4">
              Our backend services are designed to scale automatically based on traffic and booking volume.
            </p>
            <p className="text-gray-600 mb-4">
              This ensures smooth performance whether serving hundreds or thousands of users simultaneously without latency.
            </p>
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Capabilities</p>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1 bg-white border text-gray-600 text-xs rounded-full shadow-sm">Auto-Scaling</span>
                <span className="px-3 py-1 bg-white border text-gray-600 text-xs rounded-full shadow-sm">Load Balancing</span>
                <span className="px-3 py-1 bg-white border text-gray-600 text-xs rounded-full shadow-sm">Microservices</span>
              </div>
            </div>
          </div>

          {/* Card 3: Data Security & Reliability */}
          <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
            <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
              <ShieldCheck className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Data Security & Reliability</h3>
            <p className="text-gray-600 mb-6">
              Reliability and data protection are core priorities of our technology strategy. We ensure user trust through rigorous protocols.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Lock className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Secure Storage</h4>
                  <p className="text-xs text-gray-500">Encrypted user and travel data handling.</p>
                </div>
              </div>
              <div className="flex items-start">
                <Database className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">System Monitoring</h4>
                  <p className="text-xs text-gray-500">24/7 health checks and access controls.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Analytics & Monitoring */}
          <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
            <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300">
              <BarChart3 className="w-8 h-8 text-orange-500 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Analytics & Monitoring</h3>
            <p className="text-gray-600 mb-6">
              Our platform is analytics-ready, enabling real-time insights into user behavior, booking trends, and operational performance.
            </p>
            <div className="bg-gray-900 text-gray-300 p-4 rounded-lg font-mono text-xs">
              <p className="mb-2">// Insights Engine</p>
              <p className="text-green-400">{`> Tracking: User_Behavior`}</p>
              <p className="text-green-400">{`> Analysis: Booking_Trends`}</p>
              <p className="text-blue-400">{`> Result: Improved Service Quality`}</p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. TECH STACK STRIP (Visual filler) */}
      <section className="bg-gray-100 py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center px-4">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">Powered By Modern Tech Stack</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Just text placeholders representing logos since we don't have logo images */}
            <span className="text-xl font-bold text-gray-700">React</span>
            <span className="text-xl font-bold text-gray-700">Node.js</span>
            <span className="text-xl font-bold text-gray-700">MongoDB</span>
            <span className="text-xl font-bold text-gray-700">Tailwind</span>
            <span className="text-xl font-bold text-gray-700">AWS / Cloud</span>
          </div>
        </div>
      </section>

    </div>
  );
};

export default TechnologyPage;