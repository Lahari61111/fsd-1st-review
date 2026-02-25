import React from 'react';
import { Shield, Users, Home, Map, Settings, AlertCircle, CheckCircle, BarChart3 } from 'lucide-react';

export default function AdminDashboard({ user, homestays, attractions }) {
  const stats = [
    { name: 'Total Users', value: '1,284', icon: Users, color: 'bg-blue-50 text-blue-600' },
    { name: 'Active Homestays', value: homestays.length, icon: Home, color: 'bg-emerald-50 text-emerald-600' },
    { name: 'Attractions', value: attractions.length, icon: Map, color: 'bg-amber-50 text-amber-600' },
    { name: 'Pending Approvals', value: '12', icon: AlertCircle, color: 'bg-red-50 text-red-600' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 flex items-center gap-3">
            <Shield className="w-8 h-8 text-emerald-600" />
            Admin Control Center
          </h1>
          <p className="text-zinc-500">Monitor and manage the entire StayLocal platform.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 text-zinc-400 hover:text-zinc-600 transition-colors">
            <Settings className="w-6 h-6" />
          </button>
          <div className="bg-zinc-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium text-sm">
            <BarChart3 className="w-4 h-4" />
            System Status: Healthy
          </div>
        </div>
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
        {/* Platform Content Management */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
            <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-zinc-900">Pending Homestay Approvals</h2>
              <button className="text-emerald-600 text-sm font-bold hover:underline">View All</button>
            </div>
            <div className="divide-y divide-zinc-100">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-6 flex items-center justify-between hover:bg-zinc-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-zinc-100 rounded-lg overflow-hidden">
                      <img src={`https://picsum.photos/seed/pending${i}/100/100`} alt="Pending" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-zinc-900">Sunset Ridge Villa</h3>
                      <p className="text-xs text-zinc-500">Submitted by Mark Wilson • 2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                      <CheckCircle className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <AlertCircle className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
            <div className="p-6 border-b border-zinc-100">
              <h2 className="text-xl font-bold text-zinc-900">System Logs</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-zinc-400 font-mono">14:22:05</span>
                <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Info</span>
                <span className="text-zinc-600">New user registration: tourist_442@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-zinc-400 font-mono">14:18:12</span>
                <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Success</span>
                <span className="text-zinc-600">Booking confirmed for ID #BK-9921</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-zinc-400 font-mono">14:05:44</span>
                <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Warning</span>
                <span className="text-zinc-600">Failed login attempt from IP 192.168.1.45</span>
              </div>
            </div>
          </div>
        </div>

        {/* User Roles Distribution */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <h2 className="text-lg font-bold text-zinc-900 mb-6">User Distribution</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-zinc-600">Tourists</span>
                </div>
                <span className="text-sm font-bold">65%</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                  <span className="text-sm text-zinc-600">Hosts</span>
                </div>
                <span className="text-sm font-bold">25%</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                  <span className="text-sm text-zinc-600">Guides</span>
                </div>
                <span className="text-sm font-bold">10%</span>
              </div>
              <div className="w-full bg-zinc-100 h-4 rounded-full overflow-hidden flex mt-4">
                <div className="bg-blue-500 h-full" style={{ width: '65%' }}></div>
                <div className="bg-emerald-500 h-full" style={{ width: '25%' }}></div>
                <div className="bg-amber-500 h-full" style={{ width: '10%' }}></div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-6 text-white">
            <h3 className="text-lg font-bold mb-4">Admin Quick Actions</h3>
            <div className="grid grid-cols-1 gap-3">
              <button className="w-full bg-zinc-800 hover:bg-zinc-700 py-2 rounded-lg text-sm font-medium transition-colors text-left px-4">
                Generate Monthly Report
              </button>
              <button className="w-full bg-zinc-800 hover:bg-zinc-700 py-2 rounded-lg text-sm font-medium transition-colors text-left px-4">
                Manage User Permissions
              </button>
              <button className="w-full bg-zinc-800 hover:bg-zinc-700 py-2 rounded-lg text-sm font-medium transition-colors text-left px-4">
                Broadcast System Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
