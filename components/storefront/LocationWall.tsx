'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Truck, ShoppingBag, Car } from 'lucide-react';
import { setCookie, parseCookies } from 'nookies';

interface LocationWallProps {
  slug: string;
  branches: { id: string; name: string; zones: { name: string }[] }[];
}

export default function LocationWall({ slug, branches }: LocationWallProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [orderType, setOrderType] = useState<'DELIVERY' | 'PICKUP' | 'CAR_HOP'>('DELIVERY');
  const [selectedArea, setSelectedArea] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    const cookies = parseCookies();
    if (!cookies[`location_${slug}`]) {
      setIsOpen(true);
    }
  }, [slug]);

  const handleSelect = () => {
    if (!selectedArea) return;
    
    const locationData = {
      orderType,
      area: selectedArea,
      phone,
    };
    
    setCookie(null, `location_${slug}`, JSON.stringify(locationData), {
      maxAge: 30 * 24 * 60 * 60,
      path: '/',
    });
    
    setIsOpen(false);
    window.location.reload(); // Refresh to apply filters
  };

  if (!isOpen) return null;

  const allAreas = branches.flatMap(b => b.zones.map(z => z.name));
  const uniqueAreas = Array.from(new Set(allAreas)).sort();

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl"
        >
          <div className="bg-primary p-8 flex justify-center">
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-primary font-bold text-3xl shadow-lg">
              FUSE
            </div>
          </div>
          
          <div className="p-6 space-y-6 text-center">
            <h2 className="text-xl font-bold text-gray-800">Select Your Order Type</h2>
            
            <div className="flex justify-center gap-2 p-1 bg-gray-100 rounded-xl">
              <button 
                onClick={() => setOrderType('DELIVERY')}
                className={`flex-1 py-3 px-2 rounded-lg text-sm font-medium transition-all flex flex-col items-center gap-1 ${orderType === 'DELIVERY' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:bg-gray-200'}`}
              >
                <Truck size={18} />
                Delivery
              </button>
              <button 
                onClick={() => setOrderType('PICKUP')}
                className={`flex-1 py-3 px-2 rounded-lg text-sm font-medium transition-all flex flex-col items-center gap-1 ${orderType === 'PICKUP' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:bg-gray-200'}`}
              >
                <ShoppingBag size={18} />
                Pick-up
              </button>
              <button 
                onClick={() => setOrderType('CAR_HOP')}
                className={`flex-1 py-3 px-2 rounded-lg text-sm font-medium transition-all flex flex-col items-center gap-1 ${orderType === 'CAR_HOP' ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:bg-gray-200'}`}
              >
                <Car size={18} />
                Car Hop
              </button>
            </div>

            <div className="space-y-4 text-left">
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Please select your location</label>
                <div className="relative mt-1">
                  <select 
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  >
                    <option value="">Select Area</option>
                    {uniqueAreas.map(area => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                  <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Phone Number</label>
                <input 
                  type="tel"
                  placeholder="03xx-xxxxxxx"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-4 mt-1 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            <button 
              onClick={handleSelect}
              disabled={!selectedArea}
              className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary/30 active:scale-95 transition-all disabled:opacity-50 disabled:shadow-none"
            >
              Select
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
