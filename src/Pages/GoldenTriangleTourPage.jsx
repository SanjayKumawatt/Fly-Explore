import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Filter, Star, Clock, MapPin, Phone, Mail, Check } from 'lucide-react';

// Images (As per your request)
import img from "../assets/fifteendays/img1.jpg";
import img1 from "../assets/goldentriangle/img1.jpg";
import img2 from "../assets/goldentriangle/img2.jpg";
import img3 from "../assets/Footer/img5.png";
import img4 from "../assets/goldentriangle/img4.avif";
import img5 from "../assets/goldentriangle/img5.jpeg";

// --- Static Data ---
const companyName = "FLY EXPLORE TRAVELTECH PRIVATE LIMITED";

// GT Packages Data
const gtPackages = [
    // Row 1
    { id: 1, title: '02 Days Golden Triangle Tour', slug: 'gt-2-days', duration: '2 Days / 1 Night', price: 9900, rating: 4.5, reviews: 120, url: img, cities: 'Delhi, Agra, Jaipur', bestSeller: false }, 
    { id: 2, title: '03 Days Golden Triangle Tour', slug: 'gt-3-days', duration: '3 Days / 2 Nights', price: 13500, rating: 4.7, reviews: 85, url: img, cities: 'Delhi, Agra, Jaipur', bestSeller: true }, 
    { id: 3, title: '04 Days Golden Triangle Tour', slug: 'gt-4-days', duration: '4 Days / 3 Nights', price: 17800, rating: 4.8, reviews: 210, url: img, cities: 'Delhi, Agra, Jaipur', bestSeller: false }, 
    // Row 2
    { id: 4, title: '05 Days Golden Triangle Tour', slug: 'gt-5-days', duration: '5 Days / 4 Nights', price: 21500, rating: 4.7, reviews: 95, url: img, cities: 'Delhi, Agra, Jaipur', bestSeller: false }, 
    { id: 5, title: '06 Days Golden Triangle Tour', slug: 'gt-6-days', duration: '6 Days / 5 Nights', price: 24900, rating: 4.8, reviews: 150, url: img, cities: 'Delhi, Agra, Jaipur', bestSeller: true }, 
    { id: 6, title: '07 Days Golden Triangle Tour', slug: 'gt-7-days', duration: '7 Days / 6 Nights', price: 28500, rating: 4.9, reviews: 300, url: img, cities: 'Delhi, Agra, Jaipur', bestSeller: false },
    // Row 3 (Extensions)
    { id: 7, title: 'GT With Mathura Vrindavan', slug: 'gt-mathura-vrindavan', duration: '3 Days / 2 Nights', price: 15500, rating: 4.7, reviews: 60, url: img1, cities: 'Delhi, Agra, Mathura, Vrindavan', bestSeller: false },
    { id: 8, title: 'GT With Ajmer And Pushkar', slug: 'gt-ajmer-pushkar', duration: '4 Days / 3 Nights', price: 19800, rating: 4.8, reviews: 75, url: img2, cities: 'Delhi, Agra, Jaipur, Ajmer, Pushkar', bestSeller: false },
    { id: 9, title: 'GT With Bharatpur And Ranthambore', slug: 'gt-ranthambore', duration: '5 Days / 4 Nights', price: 26500, rating: 4.9, reviews: 110, url: img3, cities: 'Delhi, Agra, Jaipur, Ranthambore', bestSeller: true },
    // Row 4 (More Extensions)
    { id: 10, title: 'GT With Rajasthan Extended', slug: 'gt-with-rajasthan', duration: '10 Days / 9 Nights', price: 42000, rating: 4.9, reviews: 45, url: img4, cities: 'GT + Jodhpur, Udaipur', bestSeller: false },
    { id: 11, title: 'GT With Udaipur', slug: 'gt-with-udaipur', duration: '6 Days / 5 Nights', price: 28000, rating: 4.8, reviews: 90, url: img5, cities: 'Delhi, Agra, Jaipur, Udaipur', bestSeller: false },
];

// --- Sub-Component: Package Card ---
const GTPackageCard = ({ packageInfo }) => {
    const bookingSlug = packageInfo.slug;
    
    return (
        <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-2xl border border-gray-100 group">
            
            {/* Image (40% width on Desktop, Full on Mobile) */}
            <div className="w-full md:w-2/5 flex-shrink-0 relative overflow-hidden">
                <img 
                    src={packageInfo.url} 
                    alt={packageInfo.title} 
                    className="w-full h-48 md:h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                {packageInfo.bestSeller && (
                    <div className="absolute top-0 left-0 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-br-lg shadow-md z-10">
                        BEST SELLER
                    </div>
                )}
            </div>

            {/* Details (60% width) */}
            <div className="p-5 flex flex-col justify-between w-full md:w-3/5">
                <div>
                    {/* Title and Rating */}
                    <div className="flex justify-between items-start">
                        <Link to={`/tours/${bookingSlug}`} className="text-lg md:text-xl font-bold text-blue-900 hover:text-orange-500 transition-colors line-clamp-2">
                            {packageInfo.title}
                        </Link>
                    </div>

                    <div className="flex items-center text-sm mt-2 mb-3">
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-4 h-4 ${i < Math.floor(packageInfo.rating) ? "fill-current" : "text-gray-300"}`} />
                            ))}
                        </div>
                        <span className="text-gray-500 ml-2 text-xs">({packageInfo.reviews} Reviews)</span>
                    </div>

                    {/* Meta Info */}
                    <div className="text-sm text-gray-600 space-y-2 mt-3">
                        <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4 text-orange-500" />
                            <span className="font-medium">{packageInfo.duration}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                            <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                            <span className="leading-tight text-gray-700">{packageInfo.cities}</span>
                        </div>
                    </div>

                    {/* Highlights (Optional) */}
                    <div className="mt-4 hidden sm:block">
                        <div className="flex flex-wrap gap-2">
                             <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-50 text-blue-800">
                                <Check className="w-3 h-3 mr-1" /> Private Car
                             </span>
                             <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-50 text-blue-800">
                                <Check className="w-3 h-3 mr-1" /> Guide
                             </span>
                             <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-50 text-blue-800">
                                <Check className="w-3 h-3 mr-1" /> Hotels
                             </span>
                        </div>
                    </div>
                </div>

                {/* Price and Button */}
                <div className="flex flex-col sm:flex-row justify-between items-center mt-6 pt-4 border-t border-gray-100 gap-4 sm:gap-0">
                    <div className="text-center sm:text-left">
                        <p className="text-xs text-gray-500 uppercase font-semibold">Starting From</p>
                        <p className="text-2xl font-bold text-blue-900">
                            <span className="text-lg align-top">₹</span>{packageInfo.price.toLocaleString('en-IN')}
                        </p>
                    </div>
                    <Link
                        to={`/book-now/${bookingSlug}`}
                        state={{ interest: packageInfo.title }}
                        className="w-full sm:w-auto px-6 py-2 bg-red-600 text-white font-bold text-sm rounded-lg hover:bg-blue-900 transition-colors duration-300 shadow-md text-center"
                    >
                        BOOK NOW
                    </Link>
                </div>
            </div>
        </div>
    );
};


// --- Main Component ---
const GoldenTriangleTourPage = () => {
    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            
            {/* Page Header / Breadcrumb */}
            <div className="bg-white py-8 border-b border-gray-200 shadow-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold text-blue-900">Golden Triangle Tour Packages</h1>
                    <div className="text-sm mt-2 text-gray-500 font-medium">
                        <NavLink to="/" className="hover:text-orange-500 transition-colors">Home</NavLink> 
                        <span className="mx-2">/</span> 
                        <span className="text-orange-500">Golden Triangle</span>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    
                    {/* Column 1: Sidebar Filters (Sticky) */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-xl shadow-lg sticky top-24 border border-gray-100">
                            <h3 className="text-lg font-bold text-blue-900 mb-5 flex items-center border-b pb-3">
                                <Filter className="w-5 h-5 mr-2 text-orange-500" />
                                Filter Packages
                            </h3>
                            
                            {/* Filter Group: Duration */}
                            <div className="mb-6">
                                <p className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Duration</p>
                                <div className="space-y-2">
                                    {['3-4 Days', '5-7 Days', '8+ Days'].map((item) => (
                                        <label key={item} className="flex items-center text-sm text-gray-600 cursor-pointer hover:text-orange-500">
                                            <input type="checkbox" className="mr-3 rounded border-gray-300 text-orange-500 focus:ring-orange-500" /> 
                                            {item}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Filter Group: Extensions */}
                            <div className="mb-6">
                                <p className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Extensions</p>
                                <div className="space-y-2">
                                    {['Ranthambore', 'Udaipur', 'Mathura/Vrindavan', 'Varanasi'].map((item) => (
                                        <label key={item} className="flex items-center text-sm text-gray-600 cursor-pointer hover:text-orange-500">
                                            <input type="checkbox" className="mr-3 rounded border-gray-300 text-orange-500 focus:ring-orange-500" /> 
                                            {item}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Filter Group: Price Range */}
                            <div className="mb-6">
                                <p className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Price Range</p>
                                <input type="range" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500" min="10000" max="50000" />
                                <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
                                    <span>₹10k</span>
                                    <span>₹50k+</span>
                                </div>
                            </div>
                            
                            {/* Need Help Box */}
                            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100 text-center">
                                <h4 className="font-bold text-blue-900 mb-2">Need Help?</h4>
                                <p className="text-xs text-gray-600 mb-3">Cant decide? Call our experts for a custom plan.</p>
                                <a href="mailto:support@flyexplore.in" className="flex items-center justify-center text-sm font-bold text-orange-500 hover:text-orange-600">
                                    <Mail className="w-4 h-4 mr-2" /> support@flyexplore.in
                                </a>
                            </div>

                        </div>
                    </div>

                    {/* Column 2: Package Listing */}
                    <div className="lg:col-span-3 space-y-6">
                        {/* Listing */}
                        {gtPackages.map((pkg) => (
                            <GTPackageCard key={pkg.id} packageInfo={pkg} />
                        ))}

                        {/* Pagination */}
                        <div className="flex justify-center mt-10">
                            <nav className="flex space-x-2">
                                <button className="px-4 py-2 bg-blue-900 text-white text-sm font-medium rounded hover:bg-blue-800 transition">1</button>
                                
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GoldenTriangleTourPage;