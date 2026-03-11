'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CreditCard, Truck, CheckCircle2 } from 'lucide-react';

export default async function CheckoutPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    address: '',
    paymentMethod: 'CASH'
  });

  const steps = [
    { id: 1, title: 'Details', icon: Truck },
    { id: 2, title: 'Payment', icon: CreditCard },
    { id: 3, title: 'Confirm', icon: CheckCircle2 },
  ];

  return (
    <div className="min-h-screen bg-white pb-24">
      <header className="p-4 flex items-center gap-4 border-b">
        <button onClick={() => window.history.back()} className="p-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold">Checkout</h1>
      </header>

      <div className="p-6">
        <div className="flex justify-between mb-8">
          {steps.map((s) => (
            <div key={s.id} className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= s.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}`}>
                <s.icon size={18} />
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${step >= s.id ? 'text-primary' : 'text-gray-400'}`}>{s.title}</span>
            </div>
          ))}
        </div>

        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            <h2 className="text-xl font-bold">Your Details</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">Full Name</label>
                <input 
                  type="text" 
                  className="w-full p-4 mt-1 bg-gray-50 border border-gray-100 rounded-2xl"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">Mobile Number</label>
                <input 
                  type="tel" 
                  className="w-full p-4 mt-1 bg-gray-50 border border-gray-100 rounded-2xl"
                  placeholder="03xx-xxxxxxx"
                  value={formData.mobile}
                  onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">Delivery Address</label>
                <textarea 
                  className="w-full p-4 mt-1 bg-gray-50 border border-gray-100 rounded-2xl"
                  placeholder="House #, Street, Landmark"
                  rows={3}
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            <h2 className="text-xl font-bold">Payment Method</h2>
            <div className="grid grid-cols-1 gap-4">
              <button 
                onClick={() => setFormData({...formData, paymentMethod: 'CASH'})}
                className={`p-6 rounded-3xl border-2 text-left flex items-center justify-between ${formData.paymentMethod === 'CASH' ? 'border-primary bg-primary/5' : 'border-gray-100'}`}
              >
                <div>
                  <div className="font-bold">Cash on Delivery</div>
                  <div className="text-xs text-gray-500">Pay when you receive</div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${formData.paymentMethod === 'CASH' ? 'border-primary' : 'border-gray-300'}`}>
                  {formData.paymentMethod === 'CASH' && <div className="w-3 h-3 bg-primary rounded-full"></div>}
                </div>
              </button>
              <button 
                onClick={() => setFormData({...formData, paymentMethod: 'BANK'})}
                className={`p-6 rounded-3xl border-2 text-left flex items-center justify-between ${formData.paymentMethod === 'BANK' ? 'border-primary bg-primary/5' : 'border-gray-100'}`}
              >
                <div>
                  <div className="font-bold">Bank Transfer</div>
                  <div className="text-xs text-gray-500">Fast & Secure</div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${formData.paymentMethod === 'BANK' ? 'border-primary' : 'border-gray-300'}`}>
                  {formData.paymentMethod === 'BANK' && <div className="w-3 h-3 bg-primary rounded-full"></div>}
                </div>
              </button>
            </div>
          </motion.div>
        )}

        <div className="fixed bottom-6 left-6 right-6">
          <button 
            onClick={() => step < 3 ? setStep(step + 1) : (window.location.href = `/${slug}/track/order-123`)}
            className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary/30"
          >
            {step === 2 ? 'Place Order' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
}
