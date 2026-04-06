import React, { useState, useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Input } from '../ui/Input';
import { ArrowDownRight, ArrowUpRight, Search, Pencil, Trash2 } from 'lucide-react';
import EditTransactionModal from './EditTransactionModal';

export default function TransactionTable() {
  const { transactions, categories, deleteTransaction, role } = useFinance();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [editingTransaction, setEditingTransaction] = useState(null);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const desc = t.title || t.description || '';
      const matchesSearch = desc.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' || t.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [transactions, searchTerm, filterType]);

  const getCategoryName = (id) => categories.find(c => c.id === id)?.name || 'Unknown';

  const handleDelete = (id) => {
    if(window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="font-semibold text-textMain">Recent Transactions</h3>
          <div className="flex gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-[50%] -translate-y-[50%] text-textMuted" />
              <Input 
                className="pl-9 py-1.5 text-sm m-0" 
                placeholder="Search..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select 
              className="px-3 py-1.5 border border-border rounded-md bg-surface text-sm text-textMain outline-none focus:border-teal-500"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-teal-50/50 dark:bg-teal-900/20">
                  <th className="px-6 py-3 text-sm font-medium text-textMuted w-32">Date</th>
                  <th className="px-6 py-3 text-sm font-medium text-textMuted">Title</th>
                  <th className="px-6 py-3 text-sm font-medium text-textMuted">Category</th>
                  <th className="px-6 py-3 text-sm font-medium text-textMuted text-right">Amount</th>
                  {role === 'admin' && <th className="px-6 py-3 text-sm font-medium text-textMuted text-right">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={role === 'admin' ? 5 : 4} className="px-6 py-12 text-center text-textMuted">No transactions found. Add some to get started.</td>
                  </tr>
                ) : (
                  filteredTransactions.map((t, idx) => (
                    <tr key={t.id} className={`border-b border-border hover:bg-teal-50/30 dark:hover:bg-teal-900/10 transition-colors ${idx === filteredTransactions.length - 1 ? 'border-b-0' : ''}`}>
                      <td className="px-6 py-4 text-sm text-textMain">{new Date(t.date).toLocaleDateString()}</td>
                      <td className="px-6 py-4 text-sm font-medium text-textMain">{t.title || t.description || 'N/A'}</td>
                      <td className="px-6 py-4 text-sm text-textMuted">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-teal-100/50 border border-teal-200 text-teal-700 dark:bg-teal-900/40 dark:border-teal-800 dark:text-teal-300 text-xs font-medium shadow-sm">
                          {getCategoryName(t.categoryId)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {t.type === 'income' ? <ArrowUpRight className="w-4 h-4 text-green-500" /> : <ArrowDownRight className="w-4 h-4 text-red-500" />}
                          <span className={t.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                            ₹{t.amount.toLocaleString()}
                          </span>
                        </div>
                      </td>
                      {role === 'admin' && (
                        <td className="px-6 py-4 text-sm font-medium text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => setEditingTransaction(t)} className="p-1.5 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-md transition-colors"><Pencil className="w-4 h-4" /></button>
                            <button onClick={() => handleDelete(t.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      
      <EditTransactionModal isOpen={!!editingTransaction} onClose={() => setEditingTransaction(null)} transaction={editingTransaction} />
    </>
  );
}
