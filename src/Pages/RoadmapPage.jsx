import React from 'react';
import { Flag, Smartphone, BrainCircuit, CheckCircle2, Zap, ArrowRight } from 'lucide-react';

import img1 from "../assets/hero/img1.webp";

const RoadmapPage = () => {
    const phases = [
        {
            id: 1,
            phase: "Phase 1",
            title: "Minimum Viable Product (MVP)",
            description: "Establishing the core foundation of our digital travel ecosystem.",
            icon: <Flag className="w-6 h-6 text-white" />,
            bgIcon: "bg-blue-600",
            items: [
                "Core booking system",
                "User registration and authentication",
                "Travel listings and basic management",
                "Web-based platform launch"
            ]
        },
        {
            id: 2,
            phase: "Phase 2",
            title: "Platform Expansion",
            description: "Scaling accessibility and operational tools for all stakeholders.",
            icon: <Smartphone className="w-6 h-6 text-white" />,
            bgIcon: "bg-orange-500",
            items: [
                "Mobile application development",
                "Operator dashboards",
                "Automation of booking workflows",
                "Analytics and reporting tools"
            ]
        },
        {
            id: 3,
            phase: "Phase 3",
            title: "Intelligent Travel Platform",
            description: "Leveraging AI and data to deliver personalized, smart travel experiences.",
            icon: <BrainCircuit className="w-6 h-6 text-white" />,
            bgIcon: "bg-purple-600",
            items: [
                "AI-based travel recommendations",
                "Multi-city and multi-service expansion",
                "Partner integrations",
                "Advanced optimization features"
            ]
        }
    ];

    const images = {
        heroBg: img1,
    }

    return (
        <div className="bg-white min-h-screen font-sans text-gray-800">

            {/* 1. HERO & VISION SECTION */}
            <section
                className="relative h-64 w-full overflow-hidden bg-cover bg-no-repea flex justify-center items-center"
                style={{
                    backgroundImage: `url(${images.heroBg})`,
                    backgroundPosition: "center",
                }}

            >
                
                <div className='absolute inset-0 bg-black/40 '></div>

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    

                    <h1 className="text-4xl md:text-5xl text-white font-extrabold mb-8 tracking-tight">
                        Our Product Vision
                    </h1>

                    <p className="text-xl md:text-2xl text-blue-100 leading-relaxed font-light">
                        "We aim to build a scalable and intelligent travel platform that simplifies mobility and improves travel experiences through technology."
                    </p>
                </div>
            </section>

            {/* 2. ROADMAP TIMELINE SECTION */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-5xl mx-auto">

                    <div className="relative">
                        {/* Vertical Line (The connecting thread) */}
                        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gray-200 -translate-x-1/2 hidden md:block"></div>
                        <div className="absolute left-8 top-0 bottom-0 w-1 bg-gray-200 md:hidden"></div>

                        {/* Phases Loop */}
                        <div className="space-y-12 md:space-y-24">
                            {phases.map((item, index) => (
                                <div key={item.id} className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                                    {/* Empty Spacer for alternating layout (Desktop only) */}
                                    <div className="hidden md:block w-1/2"></div>

                                    {/* Icon Node (Center) */}
                                    <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-16 h-16 rounded-full border-4 border-white shadow-lg z-10 flex items-center justify-center transform transition-transform hover:scale-110">
                                        <div className={`w-full h-full rounded-full flex items-center justify-center ${item.bgIcon}`}>
                                            {item.icon}
                                        </div>
                                    </div>

                                    {/* Content Card */}
                                    <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${index % 2 === 0 ? 'md:pr-16 text-left' : 'md:pl-16 text-left'}`}>
                                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300">

                                            {/* Phase Tag */}
                                            <span className={`inline-block px-3 py-1 rounded text-xs font-bold text-white mb-3 ${item.bgIcon}`}>
                                                {item.phase}
                                            </span>

                                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                                {item.title}
                                            </h3>

                                            {/* Optional Description */}
                                            <p className="text-sm text-gray-500 mb-6 italic">
                                                {item.description}
                                            </p>

                                            {/* List Items */}
                                            <ul className="space-y-3">
                                                {item.items.map((point, idx) => (
                                                    <li key={idx} className="flex items-start text-gray-700">
                                                        <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                                                        <span className="font-medium">{point}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                        </div>
                                    </div>

                                </div>
                            ))}
                        </div>

                        {/* End Node */}
                        <div className="relative flex justify-center mt-12 md:mt-24">
                            <div className="w-4 h-4 bg-gray-300 rounded-full absolute left-8 md:left-1/2 -translate-x-1/2"></div>
                        </div>

                    </div>
                </div>
            </section>

        </div>
    );
};

export default RoadmapPage;