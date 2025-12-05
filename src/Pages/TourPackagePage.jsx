import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, CheckCircle, Phone, ArrowRight, MapPin, Calendar } from 'lucide-react';

// --- Import Images ---
import img1 from "../assets/packages/img1.png";
import img2 from "../assets/packages/img2.png";
import img3 from "../assets/packages/img3.png";
import img4 from "../assets/packages/img4.png";
import img5 from "../assets/packages/img5.png";
import img6 from "../assets/ourtop/img10.png";

// --- Package Details Data Map ---
const tourPackageDetailsMap = {
  '2-days-golden-triangle': {
    title: '02 Days Golden Triangle Tour',
    subtitle: 'Golden Triangle Packages',
    duration: '02 Days / 01 Night',
    location: 'Delhi, Agra, Jaipur',
    image: img1,
    overview: "Experience the essence of India's Golden Triangle in a quick 2-day tour. Visit the major landmarks of Delhi, Agra, and Jaipur, perfect for those with limited time but a desire to see India's most iconic sights.",
    highlights: [
      "Visit Taj Mahal in Agra.",
      "Explore key sights in Delhi.",
      "Quick tour of Jaipur's highlights.",
      "Private air-conditioned car."
    ]
  },
  '3-days-golden-triangle': {
    title: '03 Days Golden Triangle Tour',
    subtitle: 'Golden Triangle Packages',
    duration: '03 Days / 02 Nights',
    location: 'Delhi, Agra, Jaipur',
    image: img2,
    overview: "Our most popular package. This 3-day tour provides a comprehensive experience of Delhi, Agra, and Jaipur, balancing sightseeing with comfort. See the Taj Mahal at sunrise, explore Amber Fort, and enjoy the rich culture.",
    highlights: [
      "Sunrise visit to the Taj Mahal.",
      "Guided tour of Amber Fort in Jaipur.",
      "Explore Old and New Delhi.",
      "Stay in comfortable 3-star hotels."
    ]
  },
  'golden-triangle-ranthambore': {
    title: 'Golden Triangle With Ranthambore',
    subtitle: 'Wildlife & Heritage Tour',
    duration: '05 Days / 04 Nights',
    location: 'Delhi, Agra, Jaipur, Ranthambore',
    image: img3,
    overview: "Combine the classic Golden Triangle with the thrill of wildlife. After visiting Delhi, Agra, and Jaipur, embark on jungle safaris in Ranthambore National Park, home of the majestic Bengal tiger.",
    highlights: [
      "All Golden Triangle sights.",
      "Multiple jungle safaris in Ranthambore.",
      "Visit Bharatpur Bird Sanctuary.",
      "An ideal mix of culture and nature."
    ]
  },
  'golden-triangle-ajmer-pushkar': {
    title: 'Golden Triangle With Ajmer & Pushkar',
    subtitle: 'Heritage & Pilgrimage Tour',
    duration: '04 Days / 03 Nights',
    location: 'Delhi, Agra, Jaipur, Ajmer, Pushkar',
    image: img5,
    overview: "Extend your Golden Triangle experience with a visit to the spiritual cities of Ajmer and Pushkar. Explore the famous Brahma Temple, Pushkar Lake, and the Dargah Sharif in Ajmer.",
    highlights: [
      "All Golden Triangle sights.",
      "Visit Ajmer Sharif Dargah.",
      "Explore Pushkar Lake and Brahma Temple.",
      "Camel safari experience (optional)."
    ]
  },
  
  // Fallback data
  default: {
    title: 'Tour Package Details',
    subtitle: 'Package Information',
    duration: 'Flexible',
    location: 'India',
    image: img4,
    overview: "Details for this tour package are not available yet. Please check back later or contact us for more information.",
    highlights: ["Customizable Itinerary", "Private Transport", "Expert Guides"]
  }
};

// --- Main Component ---
const TourPackagePage = () => {
  const { slug } = useParams();
  const tour = tourPackageDetailsMap[slug] || tourPackageDetailsMap.default;
  const fallbackImageUrl = 'https://via.placeholder.com/800x500.png?text=Image+Not+Found';

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative h-[400px] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
          style={{ backgroundImage: `url(${tour.image})` }}
        >
           {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 flex flex-col justify-end h-full container mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-white">
          <div className="mb-4">
             <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
               {tour.subtitle}
             </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-3 drop-shadow-xl capitalize leading-tight">{tour.title}</h1>
          
          <div className="flex flex-wrap gap-6 text-sm md:text-base font-medium text-gray-200">
            <div className="flex items-center">
               <Clock className="w-5 h-5 mr-2 text-orange-400" /> {tour.duration}
            </div>
            <div className="flex items-center">
               <MapPin className="w-5 h-5 mr-2 text-orange-400" /> {tour.location}
            </div>
          </div>
        </div>
      </div>
      
      {/* 2. MAIN CONTENT SECTION */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column (Image) */}
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-xl shadow-2xl border-4 border-white group">
              <img 
                src={tour.image} 
                alt={tour.title} 
                className="w-full h-auto max-h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" 
                onError={(e) => { e.currentTarget.src = fallbackImageUrl; }}
              />
            </div>
          </div>

          {/* Right Column (Details) */}
          <div className="lg:col-span-1 space-y-8">
            
            {/* Overview Section */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
               <div className="flex items-center mb-4 border-b pb-3 border-gray-100">
                 <div className="w-1 h-6 bg-orange-500 rounded mr-3"></div>
                 <h2 className="text-2xl font-bold text-blue-900">Tour Overview</h2>
               </div>
               <p className="text-gray-600 leading-relaxed text-justify">
                 {tour.overview}
               </p>
            </div>

            {/* Highlights Section */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
               <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center">
                 <CheckCircle className="w-5 h-5 text-orange-500 mr-2" />
                 Tour Highlights
               </h3>
               <ul className="space-y-3">
                 {tour.highlights.map((item, index) => (
                   <li key={index} className="flex items-start text-gray-700 bg-blue-50 p-3 rounded-lg">
                     <CheckCircle className="w-4 h-4 text-green-600 mr-3 flex-shrink-0 mt-1" />
                     <span className="text-sm font-medium">{item}</span>
                   </li>
                 ))}
               </ul>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-4 pt-2">
              <Link
                to={`/book-now/${slug}`}
                state={{ title: tour.title, imageUrl: tour.image }}
                className="flex items-center justify-center w-full px-6 py-4 bg-red-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-900 transition-all duration-300 transform hover:-translate-y-1"
              >
                BOOK THIS TOUR
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              
              <Link
                to="/contact"
                className="flex items-center justify-center w-full px-6 py-4 border-2 border-blue-900 text-blue-900 font-bold rounded-lg hover:bg-blue-50 transition-all duration-300"
              >
                <Phone className="mr-2 w-5 h-5" />
                TALK TO EXPERT
              </Link>
            </div>
            
            <div className="text-center">
                <Link to="/" className="inline-flex items-center text-gray-500 hover:text-orange-500 font-medium transition-colors text-sm">
                  ← Back to All Packages
                </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TourPackagePage;