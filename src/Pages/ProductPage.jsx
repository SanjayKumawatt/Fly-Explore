import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Settings, Globe, Smartphone, UserCheck, BarChart3, Search, CheckCircle,
  Clock, Sun, Sunrise, Calendar, Filter, Star, MapPin, Mail, Check
} from 'lucide-react';

// --- IMAGES IMPORT (As per your request) ---
import imgDurationHero from "../assets/tourbyduration/hero.jpg";
import imgDur1 from "../assets/tourbyduration/img1.jpg";
import imgDur2 from "../assets/tourbyduration/img2.jpg";
import imgDur3 from "../assets/tourbyduration/img3.jpg";
import imgDur9 from "../assets/ourtop/img10.png";

// GT Images
import imgGtMain from "../assets/fifteendays/img1.jpg";
import imgGt1 from "../assets/goldentriangle/img1.jpg";
import imgGt2 from "../assets/goldentriangle/img2.jpg";
import imgGt3 from "../assets/Footer/img5.png";
import imgGt4 from "../assets/goldentriangle/img4.avif";
import imgGt5 from "../assets/goldentriangle/img5.jpeg";

// Rajasthan Images
import imgRaj1 from "../assets/rajasthantour/img1.jpg";
import imgRaj2 from "../assets/rajasthantour/img2.webp";
import imgRaj3 from "../assets/rajasthantour/ig3.webp";
import imgRaj4 from "../assets/rajasthantour/img4.webp";
import imgRaj5 from "../assets/rajasthantour/img5.jpg";
import imgRaj6 from "../assets/rajasthantour/img8.jpg";
import imgRaj7 from "../assets/rajasthantour/img7.webp";
import imgRaj8 from "../assets/rajasthantour/img8.jpg";
import imgRaj9 from "../assets/rajasthantour/img9.jpg";

import img1 from "../assets/hero/img1.webp";

const images = {
  heroBg: img1,
}


// ==========================================
// DATA CONSTANTS
// ==========================================

// 1. Tour Duration Data
const durationOptions = [
  { title: '1 - 3 Days Trips', subtitle: 'Quick Getaways & Short Breaks', slug: '1-3-days', icon: Sun, image: imgDur1 },
  { title: '4 - 7 Days Tours', subtitle: 'Standard Vacations & Golden Triangle', slug: '4-7-days', icon: Clock, image: imgDur2 },
  { title: '8 - 14 Days Holidays', subtitle: 'Extended Journeys & Multi-Region Tours', slug: '8-14-days', icon: Calendar, image: imgDur3 },
  { title: '15+ Days Grand Tours', subtitle: 'Subcontinent Exploration', slug: '15-plus-days', icon: Sunrise, image: imgDur9 },
];

// 2. GT Packages Data
const gtPackages = [
  { id: 1, title: '02 Days Golden Triangle Tour', slug: 'gt-2-days', duration: '2 Days / 1 Night', price: 9900, rating: 4.5, reviews: 120, url: imgGtMain, cities: 'Delhi, Agra, Jaipur', bestSeller: false },
  { id: 2, title: '03 Days Golden Triangle Tour', slug: 'gt-3-days', duration: '3 Days / 2 Nights', price: 13500, rating: 4.7, reviews: 85, url: imgGtMain, cities: 'Delhi, Agra, Jaipur', bestSeller: true },
  { id: 3, title: '04 Days Golden Triangle Tour', slug: 'gt-4-days', duration: '4 Days / 3 Nights', price: 17800, rating: 4.8, reviews: 210, url: imgGtMain, cities: 'Delhi, Agra, Jaipur', bestSeller: false },
  { id: 4, title: '05 Days Golden Triangle Tour', slug: 'gt-5-days', duration: '5 Days / 4 Nights', price: 21500, rating: 4.7, reviews: 95, url: imgGtMain, cities: 'Delhi, Agra, Jaipur', bestSeller: false },
  { id: 5, title: '06 Days Golden Triangle Tour', slug: 'gt-6-days', duration: '6 Days / 5 Nights', price: 24900, rating: 4.8, reviews: 150, url: imgGtMain, cities: 'Delhi, Agra, Jaipur', bestSeller: true },
  { id: 6, title: '07 Days Golden Triangle Tour', slug: 'gt-7-days', duration: '7 Days / 6 Nights', price: 28500, rating: 4.9, reviews: 300, url: imgGtMain, cities: 'Delhi, Agra, Jaipur', bestSeller: false },
  { id: 7, title: 'GT With Mathura Vrindavan', slug: 'gt-mathura-vrindavan', duration: '3 Days / 2 Nights', price: 15500, rating: 4.7, reviews: 60, url: imgGt1, cities: 'Delhi, Agra, Mathura, Vrindavan', bestSeller: false },
  { id: 8, title: 'GT With Ajmer And Pushkar', slug: 'gt-ajmer-pushkar', duration: '4 Days / 3 Nights', price: 19800, rating: 4.8, reviews: 75, url: imgGt2, cities: 'Delhi, Agra, Jaipur, Ajmer, Pushkar', bestSeller: false },
  { id: 9, title: 'GT With Bharatpur And Ranthambore', slug: 'gt-ranthambore', duration: '5 Days / 4 Nights', price: 26500, rating: 4.9, reviews: 110, url: imgGt3, cities: 'Delhi, Agra, Jaipur, Ranthambore', bestSeller: true },
  { id: 10, title: 'GT With Rajasthan Extended', slug: 'gt-with-rajasthan', duration: '10 Days / 9 Nights', price: 42000, rating: 4.9, reviews: 45, url: imgGt4, cities: 'GT + Jodhpur, Udaipur', bestSeller: false },
  { id: 11, title: 'GT With Udaipur', slug: 'gt-with-udaipur', duration: '6 Days / 5 Nights', price: 28000, rating: 4.8, reviews: 90, url: imgGt5, cities: 'Delhi, Agra, Jaipur, Udaipur', bestSeller: false },
];

// 3. Rajasthan Packages Data
const rajasthanPackages = [
  { id: 1, title: 'Delhi Jaipur Tour', slug: 'delhi-jaipur-tour', duration: '3 Days / 2 Nights', price: 12500, rating: 4.7, reviews: 120, url: imgRaj1, cities: 'Delhi, Jaipur', bestSeller: false },
  { id: 2, title: 'Delhi Jaipur Udaipur Tour', slug: 'delhi-jaipur-udaipur', duration: '5 Days / 4 Nights', price: 21500, rating: 4.8, reviews: 95, url: imgRaj2, cities: 'Delhi, Jaipur, Udaipur', bestSeller: true },
  { id: 3, title: 'Short Tour of Rajasthan', slug: 'short-rajasthan-tour', duration: '4 Days / 3 Nights', price: 16800, rating: 4.6, reviews: 80, url: imgRaj3, cities: 'Jaipur, Ajmer, Pushkar', bestSeller: false },
  { id: 4, title: 'Jaipur Pushkar Udaipur Tour', slug: 'jaipur-pushkar-udaipur', duration: '6 Days / 5 Nights', price: 26500, rating: 4.9, reviews: 150, url: imgRaj4, cities: 'Jaipur, Pushkar, Udaipur', bestSeller: true },
  { id: 5, title: 'Jaipur Jodhpur Tour', slug: 'jaipur-jodhpur-tour', duration: '4 Days / 3 Nights', price: 19500, rating: 4.7, reviews: 60, url: imgRaj5, cities: 'Jaipur, Jodhpur', bestSeller: false },
  { id: 6, title: 'Rajasthan Forts And Palaces', slug: 'rajasthan-forts', duration: '7 Days / 6 Nights', price: 31000, rating: 4.8, reviews: 110, url: imgRaj6, cities: 'Jaipur, Jaisalmer, Jodhpur', bestSeller: false },
  { id: 7, title: 'Rajasthan Tour With Varanasi', slug: 'rajasthan-varanasi-khajuraho', duration: '10 Days / 9 Nights', price: 45000, rating: 4.9, reviews: 40, url: imgRaj7, cities: 'Jaipur, Udaipur, Varanasi, Khajuraho', bestSeller: false },
  { id: 8, title: 'Real Rajasthan Tour', slug: 'real-rajasthan-tour', duration: '8 Days / 7 Nights', price: 35000, rating: 5.0, reviews: 200, url: imgRaj8, cities: 'Jodhpur, Jaisalmer, Bikaner', bestSeller: true },
  { id: 9, title: 'Rajasthan Heritage Tour', slug: 'rajasthan-heritage', duration: '6 Days / 5 Nights', price: 28000, rating: 4.8, reviews: 90, url: imgRaj9, cities: 'Jaipur, Bikaner, Mandawa', bestSeller: false },
];

// ==========================================
// SUB-COMPONENTS
// ==========================================

// 1. Duration Card
const DurationCard = ({ title, subtitle, slug, image, icon: Icon }) => (
  <Link to={`/tours/duration/${slug}`} className="relative block h-72 rounded-xl overflow-hidden shadow-lg group transition-transform duration-300 hover:scale-[1.03] cursor-pointer bg-gray-200">
    <img src={image} alt={title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Image+Unavailable'; }} />
    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 transition-colors duration-300"></div>
    <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
      <Icon className="w-8 h-8 mb-2 text-blue-400 group-hover:text-red-400" />
      <h3 className="text-2xl font-bold mb-1 drop-shadow-md">{title}</h3>
      <p className="text-sm text-gray-200">{subtitle}</p>
    </div>
  </Link>
);

// 2. Package Listing Card (Used for GT and Rajasthan)
const PackageCard = ({ packageInfo }) => {
  const bookingSlug = packageInfo.slug;
  return (
    <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-2xl border border-gray-100 group">
      <div className="w-full md:w-2/5 flex-shrink-0 relative overflow-hidden">
        <img src={packageInfo.url} alt={packageInfo.title} className="w-full h-48 md:h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        {packageInfo.bestSeller && (
          <div className="absolute top-0 left-0 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-br-lg shadow-md z-10">MOST POPULAR</div>
        )}
      </div>
      <div className="p-5 flex flex-col justify-between w-full md:w-3/5">
        <div>
          <div className="flex justify-between items-start">
            <Link to={`/tours/${bookingSlug}`} className="text-lg md:text-xl font-bold text-blue-900 hover:text-orange-500 transition-colors line-clamp-2">{packageInfo.title}</Link>
          </div>
          <div className="flex items-center text-sm mt-2 mb-3">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (<Star key={i} className={`w-4 h-4 ${i < Math.floor(packageInfo.rating) ? "fill-current" : "text-gray-300"}`} />))}
            </div>
            <span className="text-gray-500 ml-2 text-xs">({packageInfo.reviews} Reviews)</span>
          </div>
          <div className="text-sm text-gray-600 space-y-2 mt-3">
            <div className="flex items-center space-x-2"><Clock className="w-4 h-4 text-orange-500" /><span className="font-medium">{packageInfo.duration}</span></div>
            <div className="flex items-start space-x-2"><MapPin className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" /><span className="leading-tight text-gray-700">{packageInfo.cities}</span></div>
          </div>
          <div className="mt-4 hidden sm:block">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-50 text-blue-800"><Check className="w-3 h-3 mr-1" /> Sightseeing</span>
              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-50 text-blue-800"><Check className="w-3 h-3 mr-1" /> Hotels</span>
              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-50 text-blue-800"><Check className="w-3 h-3 mr-1" /> Transport</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center mt-6 pt-4 border-t border-gray-100 gap-4 sm:gap-0">
          <div className="text-center sm:text-left">
            <p className="text-xs text-gray-500 uppercase font-semibold">Starting From</p>
            <p className="text-2xl font-bold text-blue-900"><span className="text-lg align-top">₹</span>{packageInfo.price.toLocaleString('en-IN')}</p>
          </div>
          <Link to={`/book-now/${bookingSlug}`} state={{ interest: packageInfo.title }} className="w-full sm:w-auto px-6 py-2 bg-red-600 text-white font-bold text-sm rounded-lg hover:bg-blue-900 transition-colors duration-300 shadow-md text-center">BOOK NOW</Link>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const ProductPage = () => {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">

      {/* =========================================
          SECTION 1: TECH PRODUCT OVERVIEW (SaaS Style)
         ========================================= */}
      <section className="relative  text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{
          backgroundImage: `url(${images.heroBg})`,
          backgroundPosition: "center",
        }}
      >
        <div className='absolute inset-0 bg-black/40 '></div>



        <div className="max-w-4xl mx-auto text-center relative z-10">


          <span className="inline-block px-4 py-1 mb-6 text-xs font-bold tracking-widest text-blue-200 uppercase bg-blue-800 rounded-full">Our Solution</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Product Overview</h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">
            Our platform is a digital travel solution designed to simplify bookings, mobility, and trip management.
            It connects travelers with transport and travel services through a single, easy-to-use interface.
          </p>
          <div className="inline-block p-4 border border-blue-700 rounded-xl bg-blue-800/50 backdrop-blur-sm">
            <p className="text-sm font-medium text-blue-200">
              <Globe className="inline w-4 h-4 mr-2 text-orange-400" />
              Built with scalability in mind, the platform supports future expansion across cities, services, and user segments.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS & DASHBOARDS */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-gray-50 rounded-b-3xl mb-12 shadow-sm">
        {/* How it works */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <Search className="w-10 h-10 text-blue-600 mb-4" />
            <h3 className="text-lg font-bold mb-2">Search & Book</h3>
            <p className="text-sm text-gray-600">Users search for travel options, view real-time availability, and complete bookings digitally.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <Settings className="w-10 h-10 text-orange-500 mb-4" />
            <h3 className="text-lg font-bold mb-2">Automated Data</h3>
            <p className="text-sm text-gray-600">The system automatically manages trip data, user accounts, and booking confirmations.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <Smartphone className="w-10 h-10 text-blue-600 mb-4" />
            <h3 className="text-lg font-bold mb-2">Web & Mobile</h3>
            <p className="text-sm text-gray-600">All services are accessible through web and mobile-friendly interfaces.</p>
          </div>
        </div>

        {/* Dashboards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl border-l-4 border-blue-600 shadow-sm">
            <div className="flex items-center gap-3 mb-3"><UserCheck className="w-6 h-6 text-blue-600" /><h3 className="text-xl font-bold">User Dashboard</h3></div>
            <p className="text-sm text-gray-600 mb-3">Centralized view of all travel activities, upcoming trips, and history.</p>
            <ul className="text-sm space-y-1"><li className="flex"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Manage preferences</li><li className="flex"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Track bookings</li></ul>
          </div>
          <div className="bg-white p-6 rounded-xl border-l-4 border-orange-500 shadow-sm">
            <div className="flex items-center gap-3 mb-3"><BarChart3 className="w-6 h-6 text-orange-500" /><h3 className="text-xl font-bold">Operator Dashboard</h3></div>
            <p className="text-sm text-gray-600 mb-3">Enables service providers to manage listings and monitor bookings.</p>
            <ul className="text-sm space-y-1"><li className="flex"><CheckCircle className="w-4 h-4 text-orange-500 mr-2" />Data-driven insights</li><li className="flex"><CheckCircle className="w-4 h-4 text-orange-500 mr-2" />Optimize availability</li></ul>
          </div>
        </div>
      </section>


      {/* =========================================
          SECTION 2: MARKETPLACE / TOURS START
         ========================================= */}

      <div className="py-10 bg-white text-center">
        <h2 className="text-3xl font-extrabold text-blue-900 tracking-tight">Travel Marketplace Demo</h2>
        <p className="text-gray-500 mt-2">Live examples of how our technology powers travel packages.</p>
        <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* --- SUB-SECTION A: TOURS BY DURATION --- */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Browse by Duration</h2>
              <p className="text-gray-600 mt-2">Find the perfect trip length for your schedule.</p>
            </div>
            <Link to="/contact" className="hidden md:inline-block text-red-600 font-bold hover:underline">Customize your Request &rarr;</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {durationOptions.map((option) => (
              <DurationCard key={option.slug} {...option} />
            ))}
          </div>
        </div>
      </section>

      {/* --- SUB-SECTION B: GOLDEN TRIANGLE PACKAGES --- */}
      <section className="bg-white py-16 border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-900">Golden Triangle Packages</h2>
            <div className="text-sm mt-2 text-gray-500 font-medium">India's most famous tourist circuit</div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar (Visual only for this combined page) */}
            <div className="lg:col-span-1 hidden lg:block">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 sticky top-24">
                <h3 className="font-bold text-blue-900 mb-4 flex items-center"><Filter className="w-4 h-4 mr-2" /> Filters</h3>
                <div className="space-y-4">
                  <div><p className="text-xs font-bold uppercase text-gray-500 mb-2">Duration</p><div className="space-y-1">{['3-4 Days', '5-7 Days', '8+ Days'].map(i => <div key={i} className="flex items-center text-sm"><input type="checkbox" className="mr-2" />{i}</div>)}</div></div>
                  <div><p className="text-xs font-bold uppercase text-gray-500 mb-2">Budget</p><input type="range" className="w-full h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-orange-500" /></div>
                </div>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="bg-blue-100 p-4 rounded text-center"><p className="text-xs text-blue-800 font-bold mb-1">Need Custom Plan?</p><p className="text-xs text-blue-600">Call our experts anytime.</p></div>
                </div>
              </div>
            </div>

            {/* GT Listings */}
            <div className="lg:col-span-3 space-y-6">
              {gtPackages.slice(0, 5).map((pkg) => (
                <PackageCard key={pkg.id} packageInfo={pkg} />
              ))}
              <div className="text-center pt-4">
                <button className="text-blue-600 font-semibold hover:text-orange-500 transition">View All Golden Triangle Packages &darr;</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SUB-SECTION C: RAJASTHAN PACKAGES --- */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-900">Royal Rajasthan Tours</h2>
            <div className="text-sm mt-2 text-gray-500 font-medium">Explore the land of kings</div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 hidden lg:block">
              <div className="bg-white p-6 rounded-xl border border-gray-200 sticky top-24 shadow-sm">
                <h3 className="font-bold text-blue-900 mb-4 flex items-center"><Filter className="w-4 h-4 mr-2" /> Filters</h3>
                <div className="space-y-4">
                  <div><p className="text-xs font-bold uppercase text-gray-500 mb-2">Cities</p><div className="space-y-1">{['Jaipur', 'Udaipur', 'Jodhpur'].map(i => <div key={i} className="flex items-center text-sm"><input type="checkbox" className="mr-2" />{i}</div>)}</div></div>
                </div>
              </div>
            </div>

            {/* Rajasthan Listings */}
            <div className="lg:col-span-3 space-y-6">
              {rajasthanPackages.slice(0, 5).map((pkg) => (
                <PackageCard key={pkg.id} packageInfo={pkg} />
              ))}
              <div className="text-center pt-4">
                <button className="text-blue-600 font-semibold hover:text-orange-500 transition">View All Rajasthan Packages &darr;</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="py-12 bg-blue-900 text-white text-center">
        <h2 className="text-2xl font-bold mb-4">Ready to Transform Travel?</h2>
        <p className="mb-6 opacity-80">Join us in building the future of mobility.</p>
        <Link to="/contact" className="px-8 py-3 bg-orange-500 rounded-full font-bold hover:bg-orange-600 transition">Contact Sales</Link>
      </section>

    </div>
  );
};

export default ProductPage;