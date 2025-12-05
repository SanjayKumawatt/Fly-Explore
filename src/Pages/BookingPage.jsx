import React, { useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { User, Mail, Phone, MapPin, ArrowLeft, CheckCircle, Home } from 'lucide-react';

const BookingPage = () => {
  const { slug } = useParams();
  const location = useLocation();
  
  // State to track if the form is submitted
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Get tour details from state or fallback to slug
  const tourTitle = location.state?.title || slug?.replace(/-/g, ' ') || 'Custom Tour';
  const tourImageUrl =
    location.state?.imageUrl ||
    'https://via.placeholder.com/800x600.png?text=Tour+Booking';

  const handleSubmit = (e) => {
    e.preventDefault();
    // Backend logic yahan aayega (API call etc.)
    
    // Alert hata diya hai, ab state update kar rahe hain
    setIsSubmitted(true);
    
    // Page ko top par scroll kar do taaki message dikhe
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Back Button */}
      <div className="max-w-6xl mx-auto mb-6">
        <Link 
          to="/" 
          className="inline-flex items-center text-gray-600 hover:text-orange-500 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Home
        </Link>
      </div>

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        
        {/* Left Side (Tour Image & Summary) */}
        <div className="md:w-2/5 relative bg-blue-900 text-white">
          <div className="h-64 md:h-1/2 relative overflow-hidden">
             <img
                src={tourImageUrl}
                alt={tourTitle}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900 to-transparent"></div>
          </div>
          
          <div className="p-8 md:h-1/2 flex flex-col justify-center">
             <h3 className="text-sm font-bold text-orange-400 uppercase tracking-wider mb-2">You are booking</h3>
             <h2 className="text-3xl font-bold mb-6 capitalize leading-tight">{tourTitle}</h2>
             
             <div className="space-y-4">
               <div className="flex items-start">
                 <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5" />
                 <p className="text-sm text-gray-300">Best Price Guarantee</p>
               </div>
               <div className="flex items-start">
                 <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5" />
                 <p className="text-sm text-gray-300">Secure Booking Process</p>
               </div>
               <div className="flex items-start">
                 <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5" />
                 <p className="text-sm text-gray-300">24/7 Customer Support</p>
               </div>
             </div>
          </div>
        </div>

        {/* Right Side (Condition Rendering: Form OR Success Message) */}
        <div className="md:w-3/5 p-8 md:p-12 relative">
          
          {isSubmitted ? (
            // --- SUCCESS MESSAGE UI (Alert ki jagah ye dikhega) ---
            <div className="flex flex-col items-center justify-center h-full text-center animate-fadeIn">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Request Submitted!</h2>
              <p className="text-gray-600 mb-8 max-w-md text-lg leading-relaxed">
                Thank you for choosing <strong>Fly Explore</strong>. Your booking request for <span className="text-orange-600 font-semibold">{tourTitle}</span> has been received.
                <br /><br />
                Our travel experts will review your details and contact you shortly to confirm availability.
              </p>
              <Link 
                to="/" 
                className="inline-flex items-center px-8 py-4 bg-red-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-900 transition-all duration-300 transform hover:-translate-y-1"
              >
                <Home className="w-5 h-5 mr-2" /> Return to Home
              </Link>
            </div>
          ) : (
            // --- BOOKING FORM UI (Pehle ye dikhega) ---
            <>
              <div className="mb-8">
                 <h1 className="text-3xl font-bold text-blue-900 mb-2">
                   Finalize Your Trip
                 </h1>
                 <p className="text-gray-500 text-sm">
                   Fill in your details to request a reservation. Our agents will contact you shortly to confirm.
                 </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                {/* Name */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="John Doe"
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Travelling Person */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Travelers
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="2"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                 {/* Arrival Date */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Arrival Date
                  </label>
                  <div className="relative">
                     <input
                      type="date"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-gray-600"
                    />
                  </div>
                </div>

                {/* Package Name (Read Only) */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Selected Package
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MapPin className="h-5 w-5 text-orange-500" />
                    </div>
                    <input
                      type="text"
                      defaultValue={tourTitle}
                      readOnly
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-500 cursor-not-allowed font-medium"
                    />
                  </div>
                </div>

                {/* Message Box */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Dietary restrictions, flight details, or specific preferences..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none resize-none transition-all"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="sm:col-span-2 mt-4">
                  <button
                    type="submit"
                    className="w-full bg-red-600 text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-blue-900 transform hover:-translate-y-1 transition-all duration-300"
                  >
                    SUBMIT BOOKING REQUEST
                  </button>
                  <p className="text-center text-xs text-gray-400 mt-4">
                    * No payment required right now. We will confirm availability first.
                  </p>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;