import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useFinance } from '../context/FinanceContext';
import { Button } from '../components/ui/Button';
import SummaryCards from '../components/Dashboard/SummaryCards';
import ChartSection from '../components/Dashboard/ChartSection';
import TransactionTable from '../components/Dashboard/TransactionTable';
import AddTransactionModal from '../components/Dashboard/AddTransactionModal';
import OnboardingModal from '../components/Dashboard/OnboardingModal';
import PendingPayments from '../components/Dashboard/PendingPayments';
import FutureExpenses from '../components/Dashboard/FutureExpenses';
import Notepad from '../components/Dashboard/Notepad';
import MonthlyHistory from '../components/Dashboard/MonthlyHistory';
import OnlinePaymentSync from '../components/Dashboard/OnlinePaymentSync';
import InsightsSection from '../components/Dashboard/InsightsSection';
import { Sun, Moon, Shield, Eye, Hexagon } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { userProfile, role, toggleRole, darkMode, toggleDarkMode } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  return (
    <div className="min-h-screen relative">
      <OnboardingModal />

      <nav className="bg-white/80 dark:bg-surface/80 backdrop-blur-xl border-b border-white/50 dark:border-border sticky top-0 z-40 shadow-sm transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center text-teal-800 dark:text-teal-300 drop-shadow-sm transition-transform hover:scale-105 duration-300">
                <svg width="42" height="42" viewBox="0 0 100 100" className="opacity-95">
                  {/* Geometric Rings */}
                  <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="3" fill="none" strokeDasharray="14 6" opacity="0.8" />
                  <circle cx="50" cy="50" r="22" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5" />
                  
                  {/* Compass Constellation */}
                  <path d="M50 4 L57 41 L96 50 L57 59 L50 96 L43 59 L4 50 L43 41 Z" stroke="currentColor" strokeWidth="4" fill="none" strokeLinejoin="round" />
                  <path d="M50 18 L54 44 L82 50 L54 56 L50 82 L46 56 L18 50 L46 44 Z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" opacity="0.4" />
                  
                  {/* Financial Bar Chart Core */}
                  <rect x="42" y="55" width="4" height="6" fill="currentColor" rx="1" />
                  <rect x="48" y="47" width="4" height="14" fill="currentColor" rx="1" />
                  <rect x="54" y="39" width="4" height="22" fill="currentColor" rx="1" />
                </svg>
              </div>
              <div className="flex flex-col justify-center">
                <h1 className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-teal-800 to-teal-600 dark:from-teal-300 dark:to-teal-100 tracking-tight">Financial Hub</h1>
              </div>
            </div>
            <div className="flex items-center gap-3 md:gap-5">
              
              <button onClick={toggleDarkMode} className="p-2 text-textMuted hover:text-textMain rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              <button 
                onClick={toggleRole} 
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium border ${role === 'admin' ? 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-900/40 dark:text-teal-300 dark:border-teal-800/50' : 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'} transition-colors`}
                title="Simulate Role Switching"
              >
                {role === 'admin' ? <><Shield className="w-4 h-4"/> <span className="hidden md:inline">Admin</span></> : <><Eye className="w-4 h-4"/> <span className="hidden md:inline">Viewer</span></>}
              </button>

              <div className="w-px h-6 bg-border hidden sm:block"></div>

              <div className="hidden sm:flex items-center gap-2">
                <span className="text-textMuted text-sm font-medium">Welcome, {user?.name || 'User'}</span>
                <div className="h-8 w-8 bg-gradient-to-br from-teal-400 to-teal-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                  {user?.name?.charAt(0) || 'U'}
                </div>
              </div>
              <Button variant="outline" onClick={logout} className="text-xs md:text-sm py-1.5 h-auto">Sign Out</Button>
            </div>
          </div>
        </div>
      </nav>
      
      {userProfile?.isInitialized && (
        <main className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-textMain">Dashboard Overview</h2>
              <p className="text-textMuted text-sm mt-1">Full control. Your data, your rules.</p>
            </div>
            {role === 'admin' && (
              <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                + Add Transaction
              </Button>
            )}
          </div>
          
          <SummaryCards />
          
          {/* Responsive stacking: 1 col on mobile, 2/1/1 on large screens */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
            <div className="lg:col-span-2">
               <ChartSection />
            </div>
            <div className="lg:col-span-1">
               <InsightsSection />
            </div>
            <div className="lg:col-span-1">
               <MonthlyHistory />
            </div>
          </div>

          {/* Stacking widgets */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <PendingPayments />
            <FutureExpenses />
            <Notepad />
          </div>

          <TransactionTable />
          
          <OnlinePaymentSync />
        </main>
      )}

      <AddTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
