import React, { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Card, CardContent } from '../ui/Card';
import { ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';

export default function SummaryCards() {
  const { transactions } = useFinance();

  const { income, expense, balance } = useMemo(() => {
    return transactions.reduce(
      (acc, curr) => {
        if (curr.type === 'income') {
          acc.income += curr.amount;
          acc.balance += curr.amount;
        }
        if (curr.type === 'expense') {
          acc.expense += curr.amount;
          acc.balance -= curr.amount;
        }
        return acc;
      },
      { income: 0, expense: 0, balance: 0 }
    );
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <Card className="border-teal-100 dark:border-teal-900 bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-xl shadow-teal-500/20">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-teal-100 font-medium mb-1">Total Balance</p>
              <h3 className="text-3xl font-bold">₹{balance.toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm shadow-inner">
              <Wallet className="w-6 h-6 text-white" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg shadow-green-500/5 border-green-100 dark:border-green-900/30">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-textMuted font-medium mb-1">Total Income</p>
              <h3 className="text-3xl font-bold text-textMain">₹{income.toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 rounded-xl shadow-inner">
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg shadow-red-500/5 border-red-100 dark:border-red-900/30">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-textMuted font-medium mb-1">Total Expenses</p>
              <h3 className="text-3xl font-bold text-textMain">₹{expense.toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 rounded-xl shadow-inner">
              <ArrowDownRight className="w-6 h-6" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
