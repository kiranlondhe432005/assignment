import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Trash2, CalendarClock } from 'lucide-react';

export default function FutureExpenses() {
  const { futureExpenses, addFutureExpense, deleteFutureExpense, userProfile, transactions, role } = useFinance();
  const [formData, setFormData] = useState({ title: '', amount: '', date: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    addFutureExpense({ ...formData, amount: parseFloat(formData.amount) });
    setFormData({ title: '', amount: '', date: '' });
  }

  // Calculate standard Total Balance natively via Transactions (Salary is now organically included here)
  const currentBalance = transactions.reduce((acc, curr) => curr.type === 'income' ? acc + curr.amount : acc - curr.amount, 0);
  
  // Calculate expected remaining balance
  const futureTotal = futureExpenses.reduce((acc, curr) => acc + curr.amount, 0);
  const expectedBalance = currentBalance - futureTotal;

  return (
    <Card className="h-full border-cyan-200 dark:border-cyan-900/50">
      <CardHeader>
        <h3 className="font-semibold text-textMain flex items-center gap-2"><CalendarClock className="w-5 h-5 text-cyan-500"/> Future Planning</h3>
      </CardHeader>
      <CardContent>
        <div className="p-4 mb-6 bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-900/20 dark:to-cyan-900/40 border border-cyan-200 dark:border-cyan-800/30 rounded-xl shadow-inner">
          <p className="text-xs text-cyan-700 dark:text-cyan-300 font-medium">Expected Remaining Balance</p>
          <h4 className={`text-2xl font-bold mt-1 ${expectedBalance < 0 ? 'text-red-500' : 'text-cyan-700 dark:text-cyan-400'}`}>
            ₹{expectedBalance.toLocaleString()}
          </h4>
          <p className="text-xs text-textMuted mt-1">Based on current balance + expected incoming salary - future expenses.</p>
        </div>

        {role === 'admin' && (
          <form onSubmit={handleAdd} className="space-y-3 mb-6">
            <Input placeholder="Expense Title (e.g. Next month rent)" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
            <div className="grid grid-cols-2 gap-3">
               <Input type="number" placeholder="Amount (₹)" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} required />
               <Input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} required />
            </div>
            <Button type="submit" variant="secondary" className="w-full py-2 text-sm text-cyan-700 bg-cyan-50 hover:bg-cyan-100 dark:bg-cyan-900/30 border border-cyan-200 border-dashed">Plan Expense</Button>
          </form>
        )}
        
        <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2">
          {futureExpenses.length === 0 ? <p className="text-sm text-textMuted text-center py-2">No future expenses planned.</p> : null}
          {futureExpenses.map(f => (
            <div key={f.id} className="flex justify-between items-center p-3 bg-white/60 dark:bg-surface/60 rounded-lg border border-cyan-100 dark:border-cyan-800/30 shadow-sm">
              <div>
                <h4 className="text-sm font-bold text-textMain">{f.title}</h4>
                <p className="text-xs text-cyan-600 dark:text-cyan-400 mt-0.5">Date: {new Date(f.date).toLocaleDateString()}</p>
                <p className="text-sm font-bold mt-1 text-slate-700 dark:text-slate-300">₹{f.amount.toLocaleString()}</p>
              </div>
              {role === 'admin' && (
                <button onClick={() => deleteFutureExpense(f.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors">
                  <Trash2 className="w-4 h-4"/>
                </button>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
