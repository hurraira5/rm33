'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, Utensils, Truck, PackageCheck } from 'lucide-react';

export default function TrackingPage() {
  const [status, setStatus] = useState('RECEIVED'); // RECEIVED -> ACCEPTED -> PREPARING -> DELIVERED

  const steps = [
    { id: 'RECEIVED', label: 'Received', icon: Clock },
    { id: 'ACCEPTED', label: 'Accepted', icon: CheckCircle2 },
    { id: 'PREPARING', label: 'Preparing', icon: Utensils },
    { id: 'DELIVERED', label: 'Delivered', icon: Truck },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(prev => {
        if (prev === 'RECEIVED') return 'ACCEPTED';
        if (prev === 'ACCEPTED') return 'PREPARING';
        if (prev === 'PREPARING') return 'DELIVERED';
        return prev;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentStepIndex = steps.findIndex(s => s.id === status);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-md mx-auto space-y-6">
        <div className="bg-primary text-white p-8 rounded-[40px] text-center shadow-xl shadow-primary/20">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <PackageCheck size={32} />
          </div>
          <h1 className="text-2xl font-bold">Thank You!</h1>
          <p className="text-white/80 text-sm mt-1">Your order has been placed successfully</p>
        </div>

        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-8">
            <div>
              <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Order No</div>
              <div className="text-lg font-bold">#Y4JWTX</div>
            </div>
            <div className={`px-4 py-1 rounded-full text-xs font-bold ${status === 'DELIVERED' ? 'bg-green-100 text-green-600' : 'bg-primary/10 text-primary'}`}>
              {status}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="relative space-y-8">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-100"></div>
            <div 
              className="absolute left-6 top-0 w-0.5 bg-primary transition-all duration-1000" 
              style={{ height: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
            ></div>

            {steps.map((s, i) => {
              const isActive = i <= currentStepIndex;
              const Icon = s.icon;
              return (
                <div key={s.id} className="flex items-center gap-6 relative z-10">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${isActive ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-white border-2 border-gray-100 text-gray-300'}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className={`font-bold ${isActive ? 'text-gray-800' : 'text-gray-300'}`}>{s.label}</div>
                    {isActive && i === currentStepIndex && (
                      <div className="text-xs text-primary font-medium animate-pulse">In progress...</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button 
          onClick={() => window.location.href = '/'}
          className="w-full bg-white text-gray-800 py-4 rounded-2xl font-bold border border-gray-100 shadow-sm"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
