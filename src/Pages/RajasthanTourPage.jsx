import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Filter, Star, Clock, MapPin, Mail, Check } from 'lucide-react';

// Images (As per your code)
import img1 from "../assets/rajasthantour/img1.jpg";
import img2 from "../assets/rajasthantour/img2.webp";
import img3 from "../assets/rajasthantour/ig3.webp";
import img4 from "../assets/rajasthantour/img4.webp";
import img5 from "../assets/rajasthantour/img5.jpg";
import img6 from "../assets/rajasthantour/img8.jpg"; // Check if duplicates exist in your folder
import img7 from "../assets/rajasthantour/img7.webp";
import img8 from "../assets/rajasthantour/img8.jpg";
import img9 from "../assets/rajasthantour/img9.jpg";

// --- Static Data ---
const companyName = "FLY EXPLORE TRAVELTECH PRIVATE LIMITED";

// Rajasthan Packages Data
const rajasthanPackages = [
    // Row 1
    { id: 1, title: 'Delhi Jaipur Tour', slug: 'delhi-jaipur-tour', duration: '3 Days / 2 Nights', price: 12500, rating: 4.7, reviews: 120, url: img1, cities: 'Delhi, Jaipur', bestSeller: false },
    { id: 2, title: 'Delhi Jaipur Udaipur Tour', slug: 'delhi-jaipur-udaipur', duration: '5 Days / 4 Nights', price: 21500, rating: 4.8, reviews: 95, url: img2, cities: 'Delhi, Jaipur, Udaipur', bestSeller: true },
    { id: 3, title: 'Short Tour of Rajasthan', slug: 'short-rajasthan-tour', duration: '4 Days / 3 Nights', price: 16800, rating: 4.6, reviews: 80, url: img3, cities: 'Jaipur, Ajmer, Pushkar', bestSeller: false },
    // Row 2
    { id: 4, title: 'Jaipur Pushkar Udaipur Tour', slug: 'jaipur-pushkar-udaipur', duration: '6 Days / 5 Nights', price: 26500, rating: 4.9, reviews: 150, url: img4, cities: 'Jaipur, Pushkar, Udaipur', bestSeller: true },
    { id: 5, title: 'Jaipur Jodhpur Tour', slug: 'jaipur-jodhpur-tour', duration: '4 Days / 3 Nights', price: 19500, rating: 4.7, reviews: 60, url: img5, cities: 'Jaipur, Jodhpur', bestSeller: false },
    { id: 6, title: 'Rajasthan Forts And Palaces', slug: 'rajasthan-forts', duration: '7 Days / 6 Nights', price: 31000, rating: 4.8, reviews: 110, url: img6, cities: 'Jaipur, Jaisalmer, Jodhpur', bestSeller: false },
    // Row 3
    { id: 7, title: 'Rajasthan Tour With Varanasi', slug: 'rajasthan-varanasi-khajuraho', duration: '10 Days / 9 Nights', price: 45000, rating: 4.9, reviews: 40, url: img7, cities: 'Jaipur, Udaipur, Varanasi, Khajuraho', bestSeller: false },
    { id: 8, title: 'Real Rajasthan Tour', slug: 'real-rajasthan-tour', duration: '8 Days / 7 Nights', price: 35000, rating: 5.0, reviews: 200, url: img8, cities: 'Jodhpur, Jaisalmer, Bikaner', bestSeller: true },
    { id: 9, title: 'Rajasthan Heritage Tour', slug: 'rajasthan-heritage', duration: '6 Days / 5 Nights', price: 28000, rating: 4.8, reviews: 90, url: img9, cities: 'Jaipur, Bikaner, Mandawa', bestSeller: false },
];

// --- Sub-Component: Package Card ---
const RajasthanPackageCard = ({ packageInfo }) => {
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
                        MOST POPULAR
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

                    {/* Features/Highlights (Hidden on very small screens) */}
                    <div className="mt-4 hidden sm:block">
                        <div className="flex flex-wrap gap-2">
                             <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-50 text-blue-800">
                                <Check className="w-3 h-3 mr-1" /> Sightseeing
                             </span>
                             <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-50 text-blue-800">
                                <Check className="w-3 h-3 mr-1" /> Hotels
                             </span>
                             <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-50 text-blue-800">
                                <Check className="w-3 h-3 mr-1" /> Transport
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
const RajasthanTourPage = () => {
    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            
            {/* Page Header / Breadcrumb */}
            <div className="bg-white py-8 border-b border-gray-200 shadow-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold text-blue-900">Rajasthan Tour Packages</h1>
                    <div className="text-sm mt-2 text-gray-500 font-medium">
                        <NavLink to="/" className="hover:text-orange-500 transition-colors">Home</NavLink> 
                        <span className="mx-2">/</span> 
                        <span className="text-orange-500">Rajasthan Tour</span>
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
                                    {['3-5 Days', '6-8 Days', '9+ Days'].map((item) => (
                                        <label key={item} className="flex items-center text-sm text-gray-600 cursor-pointer hover:text-orange-500">
                                            <input type="checkbox" className="mr-3 rounded border-gray-300 text-orange-500 focus:ring-orange-500" /> 
                                            {item}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Filter Group: Cities */}
                            <div className="mb-6">
                                <p className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Key Cities</p>
                                <div className="space-y-2">
                                    {['Jaipur', 'Udaipur', 'Jaisalmer', 'Jodhpur', 'Pushkar'].map((item) => (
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
                            
                            {/* Need Help Box (Added for consistency) */}
                            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100 text-center">
                                <h4 className="font-bold text-blue-900 mb-2">Need Help?</h4>
                                <p className="text-xs text-gray-600 mb-3">Plan your dream Rajasthan trip with our experts.</p>
                                <a href="mailto:support@flyexplore.in" className="flex items-center justify-center text-sm font-bold text-orange-500 hover:text-orange-600">
                                    <Mail className="w-4 h-4 mr-2" /> support@flyexplore.in
                                </a>
                            </div>

                        </div>
                    </div>

                    {/* Column 2: Package Listing */}
                    <div className="lg:col-span-3 space-y-6">
                        {/* Listing */}
                        {rajasthanPackages.map((pkg) => (
                            <RajasthanPackageCard key={pkg.id} packageInfo={pkg} />
                        ))}

                        {/* Pagination Placeholder */}
                        <div className="flex justify-center mt-10">
                            <nav className="flex space-x-2">
                                <button className="px-4 py-2 bg-blue-900 text-white text-sm font-medium rounded hover:bg-blue-800 transition">1</button>
                                <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded hover:bg-gray-50 transition">2</button>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RajasthanTourPage;