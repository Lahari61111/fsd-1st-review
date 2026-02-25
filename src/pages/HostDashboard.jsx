import React from 'react';
import { Plus, Home, Calendar, MessageSquare, DollarSign, TrendingUp, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function HostDashboard({ user, homestays, bookings }) {
  const hostHomestays = homestays.filter(h => h.host === user.name);
  const hostBookings = bookings.filter(b => hostHomestays.some(h => h.id === b.homestayId));

  const stats = [
    { name: 'Active Listings', value: hostHomestays.length, icon: Home, color: 'bg-blue-50 text-blue-600' },
    { name: 'Total Bookings', value: hostBookings.length, icon: Calendar, color: 'bg-emerald-50 text-emerald-600' },
    { name: 'Total Revenue', value: `$${hostBookings.reduce((acc, b) => acc + b.totalPrice, 0)}`, icon: DollarSign, color: 'bg-amber-50 text-amber-600' },
    { name: 'Avg. Rating', value: '4.8', icon: TrendingUp, color: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Host Dashboard</h1>
          <p className="text-zinc-500">Manage your properties and bookings.</p>
        </div>
        <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-emerald-700 transition-colors flex items-center gap-2 shadow-lg shadow-emerald-600/20">
          <Plus className="w-5 h-5" />
          Add New Listing
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-xl`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <p className="text-zinc-500 text-sm font-medium">{stat.name}</p>
            <p className="text-2xl font-bold text-zinc-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Bookings */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
            <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-zinc-900">Recent Bookings</h2>
              <button className="text-emerald-600 text-sm font-bold hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-zinc-50 text-zinc-500 text-xs font-bold uppercase tracking-wider">
                    <th className="px-6 py-4">Guest</th>
                    <th className="px-6 py-4">Property</th>
                    <th className="px-6 py-4">Dates</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {hostBookings.length > 0 ? (
                    hostBookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-zinc-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-zinc-100 rounded-full flex items-center justify-center text-xs font-bold text-zinc-600">
                              {booking.userName.charAt(0)}
                            </div>
                            <span className="text-sm font-medium text-zinc-900">{booking.userName}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-zinc-600">{booking.homestayName}</td>
                        <td className="px-6 py-4 text-sm text-zinc-600">{booking.startDate}</td>
                        <td className="px-6 py-4">
                          <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                            Confirmed
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-bold text-zinc-900">${booking.totalPrice}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center text-zinc-500">
                        No bookings yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Property Performance */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <h2 className="text-lg font-bold text-zinc-900 mb-6">Property Performance</h2>
            <div className="space-y-6">
              {hostHomestays.map((h) => (
                <div key={h.id}>
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-medium text-zinc-700 truncate mr-4">{h.name}</p>
                    <p className="text-sm font-bold text-zinc-900">85%</p>
                  </div>
                  <div className="w-full bg-zinc-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-emerald-600 rounded-2xl p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare className="w-6 h-6" />
              <h3 className="text-lg font-bold">Host Support</h3>
            </div>
            <p className="text-emerald-100 text-sm mb-6">Need help with your listing or a guest? Our support team is here for you 24/7.</p>
            <button className="w-full bg-white text-emerald-600 py-2 rounded-lg font-bold hover:bg-emerald-50 transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
