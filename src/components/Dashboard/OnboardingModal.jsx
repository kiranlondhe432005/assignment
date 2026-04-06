import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { motion } from 'framer-motion';

export default function OnboardingModal() {
  const { initializeUser, userProfile } = useFinance();
  const [formData, setFormData] = useState({ salary: '', salaryCreditDate: '', additionalIncome: '' });

  if (userProfile?.isInitialized) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    initializeUser({
      salary: parseFloat(formData.salary) || 0,
      salaryCreditDate: formData.salaryCreditDate,
      additionalIncome: parseFloat(formData.additionalIncome) || 0
    });
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-teal-950/80 backdrop-blur-md p-4">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-surface w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-border">
        <div className="p-8 text-center bg-gradient-to-br from-teal-500 to-teal-700 text-white relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <h2 className="text-3xl font-bold mb-2 relative z-10">Financial Setup</h2>
          <p className="text-teal-100 opacity-90 relative z-10">We never use default data. Your data, your rules.</p>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <Input 
            label="Monthly Salary (₹)" 
            type="number" 
            required 
            value={formData.salary} 
            onChange={(e) => setFormData({...formData, salary: e.target.value})} 
            placeholder="e.g. 50000"
          />
          <Input 
            label="Salary Credit Date (Day of Month)" 
            type="number" 
            min="1" max="31"
            required 
            value={formData.salaryCreditDate} 
            onChange={(e) => setFormData({...formData, salaryCreditDate: e.target.value})} 
            placeholder="e.g. 1"
          />
          <Input 
            label="Expected Additional Income (Optional) (₹)" 
            type="number" 
            value={formData.additionalIncome} 
            onChange={(e) => setFormData({...formData, additionalIncome: e.target.value})} 
            placeholder="e.g. 5000"
          />
          <Button type="submit" className="w-full mt-6 py-3 text-lg">Initialise Dashboard</Button>
        </form>
      </motion.div>
    </div>
  );
}
