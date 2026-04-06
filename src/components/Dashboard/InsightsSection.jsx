import React, { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Lightbulb, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function InsightsSection() {
  const { transactions, categories } = useFinance();

  const insights = useMemo(() => {
    if (transactions.length === 0) return null;

    // 1. Highest Spending Category
    const categoryTotals = {};
    let highestCatId = null;
    let highestCatTotal = 0;

    transactions.forEach(t => {
      if (t.type === 'expense') {
        categoryTotals[t.categoryId] = (categoryTotals[t.categoryId] || 0) + t.amount;
        if (categoryTotals[t.categoryId] > highestCatTotal) {
          highestCatTotal = categoryTotals[t.categoryId];
          highestCatId = t.categoryId;
        }
      }
    });

    const highestCatName = categories.find(c => c.id === highestCatId)?.name || 'Unknown';

    // 2. Month over Month (MoM) comparison
    const now = new Date();
    const currentMonthPrefix = now.toISOString().substring(0, 7);
    const lastMonthDate = new Date();
    lastMonthDate.setMonth(lastMonthDate.getMonth() - 1);
    const lastMonthPrefix = lastMonthDate.toISOString().substring(0, 7);

    let currentMonthExpense = 0;
    let lastMonthExpense = 0;

    transactions.forEach(t => {
      if (t.type === 'expense') {
        if (t.date.startsWith(currentMonthPrefix)) currentMonthExpense += t.amount;
        if (t.date.startsWith(lastMonthPrefix)) lastMonthExpense += t.amount;
      }
    });

    let momMessage = "Not enough history to compare.";
    let momTrend = 'flat'; // flat, up, down

    if (lastMonthExpense > 0) {
      const diff = currentMonthExpense - lastMonthExpense;
      const momPercent = Math.abs(Math.round((diff / lastMonthExpense) * 100));
      if (diff > 0) {
        momMessage = `You spent ${momPercent}% more than last month.`;
        momTrend = 'up';
      } else if (diff < 0) {
        momMessage = `Great! You spent ${momPercent}% less than last month.`;
        momTrend = 'down';
      } else {
        momMessage = "Your spending is exactly the same as last month.";
      }
    } else if (currentMonthExpense > 0) {
      momMessage = `You have spent ₹${currentMonthExpense.toLocaleString()} this month so far.`;
    }

    return {
      highestCatName, highestCatTotal, momMessage, momTrend
    };

  }, [transactions, categories]);

  if (!insights) {
    return (
      <Card className="h-full border-blue-200 dark:border-blue-900/50">
        <CardHeader>
          <h3 className="font-semibold text-textMain flex items-center gap-2"><Lightbulb className="w-5 h-5 text-blue-500" fill="currentColor" fillOpacity={0.2} /> Analytics & Insights</h3>
        </CardHeader>
        <CardContent className="h-[200px] flex items-center justify-center text-sm text-textMuted">
          <p>Add transactions to generate AI insights.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full border-blue-200 dark:border-blue-900/50">
      <CardHeader>
        <h3 className="font-semibold text-textMain flex items-center gap-2"><Lightbulb className="w-5 h-5 text-blue-500" fill="currentColor" fillOpacity={0.2} /> Analytics & Insights</h3>
      </CardHeader>
      <CardContent className="space-y-4">
        
        <div className="p-3 bg-blue-50/50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800/30">
          <p className="text-xs text-textMuted mb-1 font-medium">Highest Spending Category</p>
          <div className="flex justify-between items-center">
             <h4 className="text-sm font-bold text-textMain">{insights.highestCatName}</h4>
             <span className="text-sm font-bold text-red-500">₹{insights.highestCatTotal.toLocaleString()}</span>
          </div>
        </div>

        <div className="p-3 bg-blue-50/50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800/30">
          <p className="text-xs text-textMuted mb-2 font-medium">Monthly Trend Comparison</p>
          <div className="flex items-start gap-3">
             <div className={`p-2 rounded-full mt-1 ${insights.momTrend === 'up' ? 'bg-red-100 text-red-600' : insights.momTrend === 'down' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-500'}`}>
                {insights.momTrend === 'up' ? <TrendingUp className="w-4 h-4" /> : insights.momTrend === 'down' ? <TrendingDown className="w-4 h-4"/> : <Minus className="w-4 h-4" />}
             </div>
             <div>
               <p className="text-sm text-textMain font-medium leading-tight">{insights.momMessage}</p>
             </div>
          </div>
        </div>

      </CardContent>
    </Card>
  )
}
