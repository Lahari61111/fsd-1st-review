import React from 'react';
import { Star, MapPin, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function Card({ item, type, onClick }) {
  const isHomestay = type === 'homestay';

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer group"
      onClick={onClick}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={isHomestay ? item.images[0] : item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {isHomestay && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-zinc-900">
            <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
            {item.rating}
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-zinc-900 leading-tight">{item.name}</h3>
          {isHomestay && (
            <p className="text-emerald-600 font-bold">
              ${item.price}<span className="text-zinc-400 text-xs font-normal">/night</span>
            </p>
          )}
        </div>
        
        <div className="flex items-center gap-1 text-zinc-500 text-sm mb-3">
          <MapPin className="w-3 h-3" />
          {item.location}
        </div>

        {isHomestay ? (
          <div className="flex items-center gap-3 pt-3 border-t border-zinc-100">
            <div className="flex items-center gap-1 text-xs text-zinc-500">
              <Users className="w-3 h-3" />
              Up to {item.maxGuests} guests
            </div>
          </div>
        ) : (
          <div className="pt-3 border-t border-zinc-100">
            <span className="inline-block px-2 py-1 bg-zinc-100 text-zinc-600 rounded text-[10px] font-bold uppercase tracking-wider">
              {item.category}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
