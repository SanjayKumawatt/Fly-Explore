import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, MapPin, Clock, Phone } from 'lucide-react';

import img from "../assets/ourtop/img9.png";

// --- Static Company Details ---
const companyInfo = {
    name: "FLY EXPLORE TRAVELTECH PRIVATE LIMITED",
    email: "support@flyexplore.in",
    phone: "+91-9828577666", // Placeholder number, update if needed
    address: "Plot No 16 ,anjandri, Nagar,ext Chitanya School, Nagaram (k.v.rangareddy), Hyderabad, Rangareddy, Telangana, India, 500083.",
    workingHours: "Mon - Sat: 9:00 AM to 6:00 PM"
};

const ContactPage = () => {

    const handleSubmit = (e) => {
        e.preventDefault();
        // Backend integration logic here
        alert('Thank you! Your message has been sent to Fly Explore Team.');
        e.target.reset();
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            
            {/* Hero Section with Background Image */}
            <div
                className="relative h-[350px] flex items-center justify-center bg-cover bg-center fixed-bg"
                style={{ backgroundImage: `url(${img})` }}
            >
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 text-center text-white">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-xl tracking-wide">Contact Us</h1>
                    <div className="text-sm md:text-base font-medium">
                        <NavLink to="/" className="hover:text-orange-500 transition-colors">Home</NavLink> 
                        <span className="mx-2 text-orange-500">/</span> 
                        <span>Contact</span>
                    </div>
                </div>
            </div>

            {/* Main Content (2-Column Layout) */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
                    
                    {/* Left Column: Contact Information */}
                    <div className="lg:col-span-1 h-fit bg-white p-8 rounded-xl shadow-xl border-t-4 border-orange-500 space-y-8">
                        <div>
                            <h2 className="text-xl font-bold text-blue-900 mb-1">
                                Get In Touch
                            </h2>
                            <p className="text-sm text-gray-500">
                                {companyInfo.name}
                            </p>
                        </div>

                        {/* Email */}
                        <div className="flex items-start space-x-4 group">
                            <div className="p-3 bg-blue-50 rounded-full group-hover:bg-orange-100 transition-colors">
                                <Mail className="w-6 h-6 text-blue-900 group-hover:text-orange-600" />
                            </div>
                            <div>
                                <p className="font-bold text-gray-800 text-sm uppercase">Email</p>
                                <a href={`mailto:${companyInfo.email}`} className="text-gray-600 hover:text-orange-600 transition-colors break-all">
                                    {companyInfo.email}
                                </a>
                            </div>
                        </div>


                        {/* Address */}
                        <div className="flex items-start space-x-4 group">
                            <div className="p-3 bg-blue-50 rounded-full group-hover:bg-orange-100 transition-colors">
                                <MapPin className="w-6 h-6 text-blue-900 group-hover:text-orange-600 flex-shrink-0" />
                            </div>
                            <div>
                                <p className="font-bold text-gray-800 text-sm uppercase">Visit Us</p>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    {companyInfo.address}
                                </p>
                            </div>
                        </div>

                        {/* Hours */}
                        <div className="flex items-start space-x-4 group">
                            <div className="p-3 bg-blue-50 rounded-full group-hover:bg-orange-100 transition-colors">
                                <Clock className="w-6 h-6 text-blue-900 group-hover:text-orange-600 flex-shrink-0" />
                            </div>
                            <div>
                                <p className="font-bold text-gray-800 text-sm uppercase">Working Hours</p>
                                <p className="text-sm text-gray-600">
                                    {companyInfo.workingHours}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="lg:col-span-2 bg-white p-8 md:p-10 rounded-xl shadow-xl">
                        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-2">Send Us a Message</h2>
                        <p className="text-gray-500 mb-8">
                            Plan your next trip with us. Fill out the form and our team will reach out shortly.
                        </p>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                                    <input 
                                        type="text" 
                                        placeholder="John Doe" 
                                        required 
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                                    <input 
                                        type="email" 
                                        placeholder="john@example.com" 
                                        required 
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                                    <input 
                                        type="tel" 
                                        placeholder="+91 98765 43210" 
                                        required 
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Subject / Interest</label>
                                    <input 
                                        type="text" 
                                        placeholder="e.g. Golden Triangle Tour" 
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                                    />
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Message</label>
                                <textarea 
                                    placeholder="Tell us about your travel plans, dates, and requirements..." 
                                    rows="5" 
                                    required 
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white resize-none transition-all"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full md:w-auto px-10 py-4 bg-red-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-900 transform hover:-translate-y-1 transition-all duration-300"
                            >
                                SEND MESSAGE
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;