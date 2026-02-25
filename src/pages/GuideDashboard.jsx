import React from 'react';
import { Map, Star, MessageSquare, Plus, Lightbulb, MapPin, Users } from 'lucide-react';

export default function GuideDashboard({ user, attractions }) {
  const guideAttractions = attractions.slice(0, 2); // Mocking attractions this guide manages

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Guide Dashboard</h1>
          <p className="text-zinc-500">Share your local expertise and help travelers.</p>
        </div>
        <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-emerald-700 transition-colors flex items-center gap-2 shadow-lg shadow-emerald-600/20">
          <Plus className="w-5 h-5" />
          Add Attraction Tip
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Managed Attractions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
            <div className="p-6 border-b border-zinc-100">
              <h2 className="text-xl font-bold text-zinc-900">Your Managed Attractions</h2>
            </div>
            <div className="divide-y divide-zinc-100">
              {guideAttractions.map((attraction) => (
                <div key={attraction.id} className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-40 aspect-square rounded-xl overflow-hidden flex-shrink-0">
                      <img src={attraction.image} alt={attraction.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-zinc-900">{attraction.name}</h3>
                        <div className="flex items-center gap-1 text-amber-500">
                          <Star className="w-4 h-4 fill-amber-500" />
                          <span className="text-sm font-bold">4.9</span>
                        </div>
                      </div>
                      <p className="text-zinc-500 text-sm mb-4">{attraction.description}</p>
                      <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                        <div className="flex items-center gap-2 text-emerald-700 mb-1">
                          <Lightbulb className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase tracking-wider">Your Guide Tip</span>
                        </div>
                        <p className="text-sm text-emerald-800 italic">"{attraction.guideTip}"</p>
                      </div>
                      <div className="mt-4 flex items-center gap-4">
                        <button className="text-emerald-600 text-sm font-bold hover:underline">Edit Attraction</button>
                        <button className="text-zinc-400 text-sm font-bold hover:text-zinc-600">View Analytics</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar - Engagement & Tips */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <h2 className="text-lg font-bold text-zinc-900 mb-6">Engagement Stats</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-50 p-4 rounded-xl text-center">
                <Users className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-zinc-900">1.2k</p>
                <p className="text-xs text-zinc-500 font-medium">Views</p>
              </div>
              <div className="bg-zinc-50 p-4 rounded-xl text-center">
                <MessageSquare className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-zinc-900">48</p>
                <p className="text-xs text-zinc-500 font-medium">Comments</p>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-6 text-white">
            <h3 className="text-lg font-bold mb-4">Guide Resources</h3>
            <p className="text-zinc-400 text-sm mb-6">Learn how to create better content and engage with more travelers.</p>
            <div className="space-y-3">
              <button className="w-full bg-zinc-800 hover:bg-zinc-700 py-2 rounded-lg text-sm font-medium transition-colors text-left px-4 flex items-center gap-3">
                <MapPin className="w-4 h-4 text-emerald-500" />
                Photography Guide
              </button>
              <button className="w-full bg-zinc-800 hover:bg-zinc-700 py-2 rounded-lg text-sm font-medium transition-colors text-left px-4 flex items-center gap-3">
                <Star className="w-4 h-4 text-amber-500" />
                Writing Better Tips
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
