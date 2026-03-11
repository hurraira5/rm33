'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, ShoppingCart, User, MapPin, Phone, ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface StorefrontContentProps {
  restaurant: any;
  currentBranch: any;
  locationData: any;
}

export default function StorefrontContent({ restaurant, currentBranch, locationData }: StorefrontContentProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState<any[]>([]);

  const categories = ['All', ...Array.from(new Set(currentBranch?.menuItems.map((item: any) => item.category) || []))];
  const filteredItems = activeCategory === 'All' 
    ? currentBranch?.menuItems 
    : currentBranch?.menuItems.filter((item: any) => item.category === activeCategory);

  return (
    <div className="pb-24">
      {/* Header */}
      <header className="bg-white sticky top-0 z-30 shadow-sm px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xs">
            {restaurant.name.substring(0, 4).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <MapPin size={12} />
              {locationData?.area || 'Select Location'}
            </div>
            <div className="text-sm font-bold">{currentBranch?.name || 'Storefront'}</div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-gray-600">
          <Phone size={20} />
          <User size={20} />
          <div className="relative">
            <ShoppingCart size={20} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Hero Slider Placeholder */}
      <div className="p-4">
        <div className="relative h-48 rounded-3xl overflow-hidden shadow-lg">
          <Image 
            src="https://picsum.photos/seed/burger/800/400" 
            alt="Promo" 
            fill 
            className="object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
            <h2 className="text-white text-2xl font-black italic uppercase leading-tight">
              Hungry? Let's<br />Double Up.
            </h2>
            <div className="flex gap-1 mt-2">
              <div className="w-8 h-1 bg-white rounded-full"></div>
              <div className="w-2 h-1 bg-white/50 rounded-full"></div>
              <div className="w-2 h-1 bg-white/50 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Categories */}
      <div className="sticky top-[64px] z-20 bg-gray-50 py-2">
        <div className="flex overflow-x-auto gap-2 px-4 no-scrollbar">
          {categories.map((cat: any) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat 
                  ? 'bg-primary text-white shadow-md' 
                  : 'bg-white text-gray-500 border border-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="px-4 mt-4">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search for your favorites..."
            className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/10"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-white p-2 rounded-xl shadow-md">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="px-4 mt-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1.5 h-6 bg-primary rounded-full"></div>
          <h3 className="text-lg font-bold">Popular Items</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {filteredItems?.map((item: any) => (
            <motion.div 
              key={item.id}
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-50"
            >
              <div className="relative h-40">
                <Image 
                  src={item.imageUrl || `https://picsum.photos/seed/${item.name}/400/400`} 
                  alt={item.name} 
                  fill 
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-4">
                <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-primary font-bold">Rs. {item.price}</span>
                  <button 
                    onClick={() => setCart([...cart, item])}
                    className="bg-primary/10 text-primary p-1.5 rounded-lg"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Cart Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 left-4 right-4 z-40">
          <button 
            onClick={() => window.location.href = `/${restaurant.slug}/checkout`}
            className="w-full bg-primary text-white p-4 rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-between font-bold"
          >
            <div className="flex items-center gap-3">
              <div className="bg-white/20 px-2 py-1 rounded-lg text-xs">{cart.length} Items</div>
              <span>View Cart</span>
            </div>
            <span>Rs. {cart.reduce((acc, item) => acc + item.price, 0)}</span>
          </button>
        </div>
      )}
    </div>
  );
}
