import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, CheckCircle, Phone, ArrowRight, Calendar } from 'lucide-react';

// --- Aapke Local Images ---
import img1 from "../assets/ourtop/img1.png";
import img2 from "../assets/ourtop/img2.png";
import img3 from "../assets/ourtop/img3.png";
import img4 from "../assets/ourtop/img4.png";
import img5 from "../assets/ourtop/img5.png";
import img6 from "../assets/ourtop/img6.png";
import img7 from "../assets/ourtop/img7.png";
import img8 from "../assets/ourtop/img8.png";
import img9 from "../assets/ourtop/img9.png";
import img10 from "../assets/ourtop/img10.png";

// --- Data Map ---
const tourDetailsMap = {
  'red-fort': {
    title: 'Red Fort (Delhi)',
    subtitle: 'Explore the Mughal Era',
    location: 'Old Delhi, India',
    image: img1,
    heroUrl: img1,
    overview: "The Red Fort or Lal Qila is a historic fort in Old Delhi, Delhi in India that served as the main residence of the Mughal Emperors. Emperor Shah Jahan commissioned construction of the Red Fort on 12 May 1638, when he decided to shift his capital from Agra to Delhi.",
    highlights: [
      "Explore the historic Red Fort complex.",
      "Learn about Mughal architecture and history.",
      "Visit the Diwan-i-Aam and Diwan-i-Khas.",
      "Private day trip with an English speaking driver."
    ]
  },
  'qutub-minar': {
    title: 'Qutub Minar (Delhi)',
    subtitle: 'The Victory Tower',
    location: 'Mehrauli, New Delhi',
    image: img2,
    heroUrl: img2,
    overview: "Qutub Minar is a minaret and 'victory tower' that forms part of the Qutb complex, a UNESCO World Heritage Site in the Mehrauli area of New Delhi, India. It is one of the most visited tourist spots in the city.",
    highlights: [
      "Visit the tallest brick minaret in the world.",
      "Explore the Qutb complex and Iron Pillar.",
      "Learn about its Indo-Islamic architectural style."
    ]
  },
  'humayuns-tomb': {
    title: 'Humayun’s Tomb (Delhi)',
    subtitle: 'Precursor to the Taj Mahal',
    location: 'Mathura Road, New Delhi',
    image: img3,
    heroUrl: img3,
    overview: "Humayun's tomb is the tomb of the Mughal Emperor Humayun in Delhi, India. The tomb was commissioned by Humayun's first wife and chief consort, Empress Bega Begum, in 1558.",
    highlights: [
      "UNESCO World Heritage Site.",
      "A stunning example of Mughal architecture.",
      "Visit the Charbagh (four-part garden)."
    ]
  },
  'india-gate': {
    title: 'India Gate (Delhi)',
    subtitle: 'The War Memorial',
    location: 'Rajpath, New Delhi',
    image: img4,
    heroUrl: img4,
    overview: "The India Gate is a war memorial located astride the Rajpath, on the eastern edge of the 'ceremonial axis' of New Delhi. It stands as a memorial to 70,000 soldiers of the British Indian Army.",
    highlights: [
      "War memorial dedicated to Indian soldiers.",
      "Visit the Amar Jawan Jyoti.",
      "Popular spot for evening strolls and picnics."
    ]
  },
  'lotus-temple': {
    title: 'Lotus Temple (Delhi)',
    subtitle: 'Baháʼí House of Worship',
    location: 'Kalkaji, New Delhi',
    image: img5,
    heroUrl: img5,
    overview: "The Lotus Temple, located in Delhi, India, is a Baháʼí House of Worship that was dedicated in December 1986. Notable for its flowerlike shape, it has become a prominent attraction in the city.",
    highlights: [
      "Visit this architectural marvel.",
      "Experience the serene and peaceful environment.",
      "Open to all, regardless of religion."
    ]
  },
  'parliament-apartment': {
    title: 'Parliament House',
    subtitle: 'Seat of Indian Democracy',
    location: 'Sansad Marg, New Delhi',
    image: img6,
    heroUrl: img6,
    overview: "The Parliament House in New Delhi is the seat of the Parliament of India. It is an iconic building designed by British architects Sir Edwin Lutyens and Sir Herbert Baker.",
    highlights: [
      "See the seat of the Indian Parliament.",
      "Marvel at the colonial architecture.",
      "Located in the heart of New Delhi."
    ]
  },
  'jama-masjid': {
    title: 'Jama Masjid (Delhi)',
    subtitle: 'India’s Largest Mosque',
    location: 'Old Delhi, India',
    image: img7,
    heroUrl: img7,
    overview: "The Masjid-i Jehan-Numa, commonly known as the Jama Masjid of Delhi, is one of the largest mosques in India. It was built by the Mughal Emperor Shah Jahan between 1650 and 1656.",
    highlights: [
      "One of the largest mosques in India.",
      "Climb the minaret for a view of Old Delhi.",
      "Experience the vibrant culture of Chandni Chowk."
    ]
  },
  'taj-mahal': {
    title: 'Taj Mahal (Agra)',
    subtitle: 'Symbol of Love',
    location: 'Agra, Uttar Pradesh',
    image: img8,
    heroUrl: img8,
    overview: "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in the Indian city of Agra. It was commissioned in 1631 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife.",
    highlights: [
      "Visit one of the Seven Wonders of the World.",
      "Experience the beauty of Mughal architecture.",
      "Private guided tour with an expert."
    ]
  },
  'agra-fort': {
    title: 'Agra Fort (Agra)',
    subtitle: 'The Red Fort of Agra',
    location: 'Agra, Uttar Pradesh',
    image: img9,
    heroUrl: img9,
    overview: "Agra Fort is a historical fort in the city of Agra in India. It was the main residence of the emperors of the Mughal Dynasty until 1638, when the capital was shifted from Agra to Delhi.",
    highlights: [
      "UNESCO World Heritage Site.",
      "Explore the magnificent palaces and mosques.",
      "Get a stunning view of the Taj Mahal from Muasamman Burj."
    ]
  },
  'fatehpur-sikri': {
    title: 'Fatehpur Sikri',
    subtitle: 'The Abandoned City',
    location: 'Agra District, Uttar Pradesh',
    image: img10,
    heroUrl: img10,
    overview: "Fatehpur Sikri is a town in the Agra District of Uttar Pradesh, India. The city itself was founded as the capital of Mughal Empire in 1571 by Emperor Akbar, serving this role from 1571 to 1585.",
    highlights: [
      "Explore the abandoned Mughal capital.",
      "Visit the Buland Darwaza and Jama Masjid.",
      "A perfect historical day trip from Agra."
    ]
  },
  
  // Fallback data
  default: {
    title: 'Tour Details',
    subtitle: 'Tour Information',
    location: 'India',
    image: 'https://via.placeholder.com/800x500.png?text=Image+Not+Found',
    heroUrl: 'https://via.placeholder.com/1200x400.png?text=Tour',
    overview: "Details for this tour are not available yet. Please check back later or contact us for more information.",
    highlights: ["Information coming soon."]
  }
};

// --- Main Component ---
const DestinationPage = () => {
  const { slug } = useParams();
  const tour = tourDetailsMap[slug] || tourDetailsMap.default;
  const fallbackImageUrl = 'https://via.placeholder.com/800x500.png?text=Image+Not+Found';

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative h-[400px] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
          style={{ backgroundImage: `url(${tour.heroUrl})` }}
        >
           {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 flex flex-col justify-end h-full container mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-white">
          <div className="mb-4">
             <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
               Destinations
             </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-2 drop-shadow-xl capitalize">{tour.title}</h1>
          <div className="flex items-center text-lg md:text-xl font-medium text-gray-200">
            <MapPin className="w-5 h-5 mr-2 text-orange-400" />
            {tour.location}
          </div>
        </div>
      </div>
      
      {/* 2. MAIN CONTENT SECTION */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column (Image & Overview) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Main Image */}
            <div className="overflow-hidden rounded-xl shadow-2xl border-4 border-white">
              <img 
                src={tour.image}
                alt={tour.title} 
                className="w-full h-auto max-h-[500px] object-cover hover:scale-105 transition-transform duration-700" 
                onError={(e) => { e.currentTarget.src = fallbackImageUrl; }}
              />
            </div>

            {/* Overview Text */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center mb-6 border-b pb-4 border-gray-100">
                    <div className="w-1 h-8 bg-orange-500 rounded mr-4"></div>
                    <h2 className="text-3xl font-bold text-blue-900">Tour Overview</h2>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg text-justify">
                {tour.overview}
                </p>
            </div>
            
            {/* Highlights */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                    <CheckCircle className="w-6 h-6 text-orange-500 mr-2" />
                    Highlights
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tour.highlights.map((item, index) => (
                    <li key={index} className="flex items-start text-gray-700 p-3 bg-blue-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">{item}</span>
                    </li>
                ))}
                </ul>
            </div>
          </div>

          {/* Right Column (Sidebar & Actions) */}
          <div className="lg:col-span-1 space-y-8">
            
            {/* Action Box */}
            <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-red-600 sticky top-24">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Interested in this Tour?</h3>
                <p className="text-sm text-gray-500 mb-6">Book now to secure your spot or contact us for a custom plan.</p>
                
                <div className="space-y-4">
                    {/* BOOK NOW Link */}
                    <Link
                        to={`/book-now/${slug}`} // Redirecting to Contact for booking query
                        state={{ interest: tour.title }}
                        className="flex items-center justify-center w-full px-6 py-4 bg-red-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-900 transition-all duration-300 transform hover:-translate-y-1"
                    >
                        BOOK THIS TOUR
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                    
                    
                </div>

                {/* Trust Badges */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                    <h4 className="text-xs font-bold text-gray-400 uppercase mb-3">Why Fly Explore?</h4>
                    <div className="space-y-2">
                        <div className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-orange-500 mr-2" /> Authorized Travel Partner
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-orange-500 mr-2" /> 24/7 Guest Support
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-orange-500 mr-2" /> Best Price Guarantee
                        </div>
                    </div>
                </div>
            </div>

          </div>
        </div>
        
        {/* Back Link */}
        <div className="mt-12">
             <Link to="/" className="inline-flex items-center text-gray-500 hover:text-orange-500 font-medium transition-colors">
              ← Back to All Destinations
            </Link>
        </div>

      </div>
    </div>
  );
};

export default DestinationPage;