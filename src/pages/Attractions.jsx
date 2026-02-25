import React, { useState } from 'react';
import { Search, MapPin, Lightbulb, Compass, Camera, Info } from 'lucide-react';
import { motion } from 'motion/react';
import Card from '../components/Card';
import { attractions } from '../data/attractions';

export default function Attractions() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAttraction, setSelectedAttraction] = useState(null);

  const categories = ['All', ...new Set(attractions.map(a => a.category))];

  const filteredAttractions = attractions.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         a.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || a.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-zinc-900 mb-4 tracking-tight">Explore Local Wonders</h1>
        <p className="text-zinc-500 text-lg max-w-2xl">Get insider tips and discover the best spots recommended by our local guides.</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-12">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search attractions..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-zinc-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all shadow-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-3 rounded-2xl font-bold whitespace-nowrap transition-all shadow-sm ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-emerald-600/20'
                  : 'bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Attractions Grid */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {filteredAttractions.map((attraction) => (
              <Card
                key={attraction.id}
                item={attraction}
                type="attraction"
                onClick={() => setSelectedAttraction(attraction)}
              />
            ))}
          </div>
          
          {filteredAttractions.length === 0 && (
            <div className="text-center py-20 bg-zinc-50 rounded-3xl border border-dashed border-zinc-200">
              <Compass className="text-zinc-300 w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-zinc-900">No attractions found</h3>
              <p className="text-zinc-500 mt-2">Try a different search or category.</p>
            </div>
          )}
        </div>

        {/* Details Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            {selectedAttraction ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                key={selectedAttraction.id}
                className="bg-white rounded-3xl border border-zinc-200 overflow-hidden shadow-xl"
              >
                <div className="aspect-[16/10]">
                  <img
                    src={selectedAttraction.image}
                    alt={selectedAttraction.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-widest mb-3">
                    <Camera className="w-4 h-4" />
                    {selectedAttraction.category}
                  </div>
                  <h2 className="text-2xl font-bold text-zinc-900 mb-2">{selectedAttraction.name}</h2>
                  <div className="flex items-center gap-1 text-zinc-500 text-sm mb-6">
                    <MapPin className="w-4 h-4" />
                    {selectedAttraction.location}
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="flex items-center gap-2 text-sm font-bold text-zinc-900 mb-2">
                        <Info className="w-4 h-4 text-blue-500" />
                        Description
                      </h3>
                      <p className="text-zinc-600 text-sm leading-relaxed">
                        {selectedAttraction.description}
                      </p>
                    </div>

                    <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                      <h3 className="flex items-center gap-2 text-sm font-bold text-emerald-700 mb-3">
                        <Lightbulb className="w-4 h-4" />
                        Guide's Insider Tip
                      </h3>
                      <p className="text-emerald-800 text-sm italic leading-relaxed">
                        "{selectedAttraction.guideTip}"
                      </p>
                    </div>
                  </div>

                  <button className="w-full mt-8 bg-zinc-900 text-white py-4 rounded-xl font-bold hover:bg-zinc-800 transition-colors shadow-lg shadow-zinc-900/10">
                    Get Directions
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="bg-zinc-50 rounded-3xl border border-dashed border-zinc-200 p-12 text-center">
                <Compass className="text-zinc-300 w-12 h-12 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-zinc-900">Select an attraction</h3>
                <p className="text-zinc-500 text-sm mt-2">Click on a card to see local insights and guide tips.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
