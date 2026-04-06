import React, { useState, useEffect } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { X } from 'lucide-react';

export default function EditTransactionModal({ isOpen, onClose, transaction }) {
  const { editTransaction, categories } = useFinance();
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (transaction) {
      setFormData(transaction);
    }
  }, [transaction]);

  if (!isOpen || !transaction) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    editTransaction(transaction.id, {
      ...formData,
      amount: parseFloat(formData.amount)
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-teal-950/40 backdrop-blur-sm p-4">
      <div className="bg-surface w-full max-w-md rounded-xl shadow-2xl border border-border overflow-hidden">
        <div className="flex justify-between items-center px-6 py-4 border-b border-border bg-teal-50/50 dark:bg-teal-900/20">
          <h2 className="text-lg font-bold text-textMain">Edit Transaction</h2>
          <button onClick={onClose} className="p-1 hover:bg-teal-100 dark:hover:bg-teal-800 rounded-full text-textMuted transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex gap-4">
            <label className="flex-1 cursor-pointer">
              <input type="radio" name="edittype" value="expense" className="peer sr-only" checked={formData.type === 'expense'} onChange={(e) => setFormData({ ...formData, type: e.target.value })}/>
              <div className="text-center py-2 rounded-md border border-border peer-checked:bg-red-500 peer-checked:text-white transition-all font-medium text-sm text-textMuted">Expense</div>
            </label>
            <label className="flex-1 cursor-pointer">
              <input type="radio" name="edittype" value="income" className="peer sr-only" checked={formData.type === 'income'} onChange={(e) => setFormData({ ...formData, type: e.target.value })}/>
              <div className="text-center py-2 rounded-md border border-border peer-checked:bg-green-500 peer-checked:text-white transition-all font-medium text-sm text-textMuted">Income</div>
            </label>
          </div>

          <Input label="Amount (₹)" type="number" required value={formData.amount || ''} onChange={e => setFormData({...formData, amount: e.target.value})} />
          <Input label="Description" type="text" required value={formData.title || formData.description || ''} onChange={e => setFormData({...formData, title: e.target.value})} />

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-textMuted">Category</label>
              <select className="px-3 py-2 border border-border rounded-md bg-surface text-textMain" value={formData.categoryId || ''} onChange={e => setFormData({...formData, categoryId: e.target.value})}>
                {categories.filter(c => c.type === formData.type).map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <Input label="Date" type="date" required value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} />
          </div>

          <div className="pt-2">
            <Button type="submit" className="w-full py-2.5">Save Changes</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
