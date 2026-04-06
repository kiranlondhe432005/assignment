import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Trash2, AlertCircle, CheckCircle } from 'lucide-react';

export default function PendingPayments() {
  const { pendingPayments, addPendingPayment, completePendingPayment, deletePendingPayment, role } = useFinance();
  const [formData, setFormData] = useState({ title: '', amount: '', dueDate: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    addPendingPayment({ ...formData, amount: parseFloat(formData.amount) });
    setFormData({ title: '', amount: '', dueDate: '' });
  }

  return (
    <Card className="h-full border-emerald-200 dark:border-emerald-900/50">
      <CardHeader>
        <h3 className="font-semibold text-textMain flex items-center gap-2"><AlertCircle className="w-5 h-5 text-emerald-500"/> Pending EMI / Dues</h3>
      </CardHeader>
      <CardContent>
        {role === 'admin' && (
          <form onSubmit={handleAdd} className="space-y-3 mb-6">
            <Input placeholder="EMI Title (e.g. Fridge, Rent)" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
            <div className="grid grid-cols-2 gap-3">
               <Input type="number" placeholder="Amount (₹)" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} required />
               <Input type="date" value={formData.dueDate} onChange={e => setFormData({...formData, dueDate: e.target.value})} required />
            </div>
            <Button type="submit" variant="secondary" className="w-full py-2 text-sm bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-300 border border-emerald-200 border-dashed">Add Due</Button>
          </form>
        )}
        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
          {pendingPayments.length === 0 ? <p className="text-sm text-textMuted text-center py-4">No pending dues. You're all clear!</p> : null}
          {pendingPayments.map(p => (
            <div key={p.id} className="flex justify-between items-center p-3 bg-white/60 dark:bg-surface/60 rounded-lg border border-emerald-100 dark:border-emerald-800/30 shadow-sm">
              <div>
                <h4 className="text-sm font-bold text-textMain">{p.title}</h4>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-0.5">Due: {new Date(p.dueDate).toLocaleDateString()}</p>
                <p className="text-sm font-bold mt-1 text-red-500">₹{p.amount.toLocaleString()}</p>
              </div>
              {role === 'admin' && (
                <div className="flex gap-2">
                   <button onClick={() => completePendingPayment(p.id)} className="p-2 text-green-600 bg-green-50 rounded-md hover:bg-green-100 transition-colors border border-green-200" title="Mark Paid and Add to Transactions">
                     <CheckCircle className="w-4 h-4"/>
                   </button>
                   <button onClick={() => deletePendingPayment(p.id)} className="p-2 text-red-600 bg-red-50 rounded-md hover:bg-red-100 transition-colors border border-red-200">
                     <Trash2 className="w-4 h-4"/>
                   </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
