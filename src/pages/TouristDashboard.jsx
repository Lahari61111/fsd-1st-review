import React from 'react';
import { Calendar, MapPin, Star, Clock, CheckCircle, Bell } from 'lucide-react';
import { motion } from 'motion/react';

export default function TouristDashboard({ user, bookings }) {
  const userBookings = bookings.filter(b => b.userId === user.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Welcome, {user.name}!</h1>
          <p className="text-zinc-500">Manage your trips and explore new destinations.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-lg flex items-center gap-2 font-medium">
            <Star className="w-4 h-4 fill-emerald-700" />
            Gold Traveler
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Bookings */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
            <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-zinc-900">Your Bookings</h2>
              <span className="bg-zinc-100 text-zinc-600 px-3 py-1 rounded-full text-xs font-bold">
                {userBookings.length} Active
              </span>
            </div>
            
            <div className="divide-y divide-zinc-100">
              {userBookings.length > 0 ? (
                userBookings.map((booking) => (
                  <div key={booking.id} className="p-6 hover:bg-zinc-50 transition-colors">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="w-full md:w-48 aspect-[4/3] rounded-xl overflow-hidden flex-shrink-0">
                        <img
                          src={booking.homestayImage}
                          alt={booking.homestayName}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-lg font-bold text-zinc-900">{booking.homestayName}</h3>
                          <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                            Confirmed
                          </span>
                        </div>
                        <div className="space-y-2 text-sm text-zinc-500">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {booking.startDate} to {booking.endDate}
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {booking.location}
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            Check-in: 2:00 PM
                          </div>
                        </div>
                        <div className="mt-4 flex items-center gap-4">
                          <button className="text-emerald-600 text-sm font-bold hover:underline">View Details</button>
                          <button className="text-zinc-400 text-sm font-bold hover:text-zinc-600">Cancel Booking</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="text-zinc-300 w-8 h-8" />
                  </div>
                  <p className="text-zinc-500">No bookings yet. Start exploring!</p>
                  <button className="mt-4 bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-emerald-700 transition-colors">
                    Find Homestays
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar - Notifications & Stats */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-zinc-900">Notifications</h2>
              <Bell className="w-5 h-5 text-zinc-400" />
            </div>
            <div className="space-y-4">
              <div className="flex gap-3 p-3 bg-emerald-50 rounded-xl">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-bold text-zinc-900">Booking Confirmed</p>
                  <p className="text-xs text-zinc-500">Your stay at Mountain View Retreat is confirmed.</p>
                </div>
              </div>
              <div className="flex gap-3 p-3 hover:bg-zinc-50 rounded-xl transition-colors cursor-pointer">
                <MapPin className="text-zinc-400 w-5 h-5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-bold text-zinc-900">New Attraction Nearby</p>
                  <p className="text-xs text-zinc-500">A local guide added a new tip for Asheville.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-6 text-white overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-2">Travel Stats</h3>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div>
                  <p className="text-zinc-400 text-xs uppercase tracking-wider font-bold">Total Stays</p>
                  <p className="text-2xl font-bold">{userBookings.length}</p>
                </div>
                <div>
                  <p className="text-zinc-400 text-xs uppercase tracking-wider font-bold">Cities</p>
                  <p className="text-2xl font-bold">3</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-600/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
