import React, { useState, useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { History, X } from 'lucide-react';

export default function MonthlyHistory() {
  const { transactions } = useFinance();
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().substring(0, 7) // "YYYY-MM"
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { income, expense, count, monthTransactions } = useMemo(() => {
    const filtered = transactions.filter(t => t.date.startsWith(selectedMonth));
    const stats = filtered.reduce((acc, t) => {
      if(t.type === 'income') acc.income += t.amount;
      if(t.type === 'expense') acc.expense += t.amount;
      acc.count += 1;
      return acc;
    }, { income: 0, expense: 0, count: 0 });

    return { ...stats, monthTransactions: filtered };
  }, [transactions, selectedMonth]);

  return (
    <>
      <Card className="h-full border-teal-200 dark:border-teal-900/50">
        <CardHeader className="flex justify-between items-center flex-row">
          <h3 className="font-semibold text-textMain flex items-center gap-2"><History className="w-5 h-5 text-teal-600"/> Account History</h3>
          <input 
            type="month" 
            value={selectedMonth} 
            onChange={e => setSelectedMonth(e.target.value)}
            className="px-2 py-1 text-sm border border-border rounded-md bg-surface text-textMain outline-none focus:border-teal-500"
          />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-textMuted">Transactions</span>
              <span className="font-bold text-textMain">{count}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-textMuted">Total Income</span>
              <span className="font-bold text-green-600 dark:text-green-400">₹{income.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-textMuted">Total Expenses</span>
              <span className="font-bold text-red-600 dark:text-red-400">₹{expense.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-3 mt-4 bg-teal-50/50 dark:bg-teal-900/20 px-3 rounded-lg border border-teal-100 dark:border-teal-800/30 shadow-inner">
              <span className="text-textMain font-bold">Net Balance</span>
              <span className={`font-bold ${income - expense < 0 ? 'text-red-500' : 'text-teal-700 dark:text-teal-400'}`}>
                ₹{(income - expense).toLocaleString()}
              </span>
            </div>

            <div className="pt-2 flex justify-center">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full py-2 text-sm text-teal-700 bg-teal-50 hover:bg-teal-100 dark:bg-teal-900/30 dark:text-teal-400 dark:hover:bg-teal-900/50 border border-teal-200 dark:border-teal-800 border-dashed rounded-md transition-colors"
              >
                View Full Monthly Records
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white/95 dark:bg-surface/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 dark:border-border w-full max-w-md max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center p-5 border-b border-border">
              <h3 className="font-bold text-textMain text-lg">Records for {selectedMonth}</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-textMuted hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors">
                <X className="w-5 h-5"/>
              </button>
            </div>
            
            <div className="p-5 overflow-y-auto flex-1 space-y-3">
              {monthTransactions.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-sm text-textMuted text-center">No activity logged this month.</p>
                </div>
              ) : (
                monthTransactions.sort((a,b) => new Date(b.date) - new Date(a.date)).map(t => (
                  <div key={t.id} className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-border">
                    <div>
                      <p className="text-sm font-bold text-textMain">{t.title}</p>
                      <p className="text-xs text-textMuted mt-0.5">{new Date(t.date).toLocaleDateString()}</p>
                    </div>
                    <span className={`text-sm font-bold ${t.type === 'income' ? 'text-teal-600 dark:text-teal-400' : 'text-red-500'}`}>
                      {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </div>
            <div className="p-4 border-t border-border bg-slate-50 dark:bg-slate-900/50 rounded-b-2xl">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-full py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-medium transition-colors"
              >
                Close Records
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
