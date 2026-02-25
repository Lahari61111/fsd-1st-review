import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Users, Wifi, Coffee, Car, Shield, Calendar, ChevronLeft, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { homestays } from '../data/homestays';
import { format, addDays } from 'date-fns';

export default function HomestayDetails({ user, onBook }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const homestay = homestays.find(h => h.id === parseInt(id));

  const [bookingData, setBookingData] = useState({
    startDate: format(new Date(), 'yyyy-MM-dd'),
    endDate: format(addDays(new Date(), 3), 'yyyy-MM-dd'),
    guests: 1
  });
  const [isBooking, setIsBooking] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  if (!homestay) return <div className="p-20 text-center">Homestay not found</div>;

  const handleBooking = (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    setIsBooking(true);
    
    // Simulate API call
    setTimeout(() => {
      const nights = Math.ceil((new Date(bookingData.endDate) - new Date(bookingData.startDate)) / (1000 * 60 * 60 * 24));
      const totalPrice = homestay.price * nights;
      
      onBook({
        id: Date.now(),
        userId: user.id,
        userName: user.name,
        homestayId: homestay.id,
        homestayName: homestay.name,
        homestayImage: homestay.images[0],
        location: homestay.location,
        startDate: bookingData.startDate,
        endDate: bookingData.endDate,
        guests: bookingData.guests,
        totalPrice: totalPrice,
        status: 'confirmed'
      });
      
      setIsBooking(false);
      setShowSuccess(true);
      
      setTimeout(() => {
        navigate('/tourist-dashboard');
      }, 2000);
    }, 1500);
  };

  const amenityIcons = {
    WiFi: Wifi,
    Kitchen: Coffee,
    'Free Parking': Car,
    Fireplace: Shield,
    Pool: Shield,
    'Beach Access': MapPin,
    AC: Shield,
    Gym: Shield,
    'Workspace': Shield,
    'Pet Friendly': Users,
    Garden: Shield,
    'Hiking Trails': MapPin,
    Books: Shield
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 mb-8 transition-colors font-medium"
      >
        <ChevronLeft className="w-5 h-5" />
        Back to listings
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-8">
          <div className="aspect-video rounded-3xl overflow-hidden shadow-xl border border-zinc-200">
            <img
              src={homestay.images[0]}
              alt={homestay.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-4xl font-bold text-zinc-900 tracking-tight mb-2">{homestay.name}</h1>
                <div className="flex items-center gap-4 text-zinc-500">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {homestay.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                    {homestay.rating} (12 reviews)
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-emerald-600">${homestay.price}</p>
                <p className="text-zinc-400 text-sm">per night</p>
              </div>
            </div>

            <div className="py-8 border-y border-zinc-100 mt-8">
              <h2 className="text-xl font-bold text-zinc-900 mb-4">About this place</h2>
              <p className="text-zinc-600 leading-relaxed text-lg">{homestay.description}</p>
            </div>

            <div className="py-8 border-b border-zinc-100">
              <h2 className="text-xl font-bold text-zinc-900 mb-6">What this place offers</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {homestay.amenities.map((amenity) => {
                  const Icon = amenityIcons[amenity] || Shield;
                  return (
                    <div key={amenity} className="flex items-center gap-3 text-zinc-600">
                      <div className="w-10 h-10 bg-zinc-50 rounded-xl flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-medium">{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="py-8">
              <h2 className="text-xl font-bold text-zinc-900 mb-6">Hosted by</h2>
              <div className="flex items-center gap-4 bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 text-xl font-bold">
                  {homestay.host.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900">{homestay.host}</h3>
                  <p className="text-zinc-500 text-sm">Superhost • 2 years hosting</p>
                </div>
                <button className="ml-auto bg-white border border-zinc-200 px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-50 transition-colors">
                  Contact Host
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Booking Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white rounded-3xl border border-zinc-200 p-8 shadow-xl shadow-zinc-200/50">
            <h2 className="text-2xl font-bold text-zinc-900 mb-6">Book your stay</h2>
            
            <form onSubmit={handleBooking} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Check-in</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                    <input
                      type="date"
                      required
                      className="w-full pl-10 pr-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                      value={bookingData.startDate}
                      onChange={(e) => setBookingData({ ...bookingData, startDate: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Check-out</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                    <input
                      type="date"
                      required
                      className="w-full pl-10 pr-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                      value={bookingData.endDate}
                      onChange={(e) => setBookingData({ ...bookingData, endDate: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Guests</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                  <select
                    className="w-full pl-10 pr-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer text-sm"
                    value={bookingData.guests}
                    onChange={(e) => setBookingData({ ...bookingData, guests: parseInt(e.target.value) })}
                  >
                    {[...Array(homestay.maxGuests)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1} Guest{i > 0 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex justify-between text-zinc-500">
                  <span>${homestay.price} x 3 nights</span>
                  <span>${homestay.price * 3}</span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>Service fee</span>
                  <span>$25</span>
                </div>
                <div className="flex justify-between text-zinc-900 font-bold text-lg pt-3 border-t border-zinc-100">
                  <span>Total</span>
                  <span>${homestay.price * 3 + 25}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isBooking || showSuccess}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2 ${
                  showSuccess 
                    ? 'bg-emerald-100 text-emerald-700' 
                    : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-600/20'
                }`}
              >
                {isBooking ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : showSuccess ? (
                  <>
                    <CheckCircle className="w-6 h-6" />
                    Booking Confirmed!
                  </>
                ) : (
                  'Reserve Now'
                )}
              </button>
              
              <p className="text-center text-zinc-400 text-xs">You won't be charged yet</p>
            </form>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-zinc-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-3xl p-12 text-center max-w-sm w-full shadow-2xl"
            >
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="text-emerald-600 w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-2">Booking Confirmed!</h3>
              <p className="text-zinc-500 mb-8">Your stay at {homestay.name} has been successfully booked.</p>
              <div className="animate-pulse text-emerald-600 font-bold">Redirecting to dashboard...</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
