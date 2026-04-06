import React, { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { PieChart, Pie, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';

export default function ChartSection() {
  const { transactions, categories } = useFinance();

  const { lineData, pieData } = useMemo(() => {
    const groupedByDate = transactions.reduce((acc, curr) => {
      const dateStr = new Date(curr.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      if (!acc[dateStr]) acc[dateStr] = { date: dateStr, income: 0, expense: 0, rawDate: curr.date };
      if (curr.type === 'income') acc[dateStr].income += curr.amount;
      if (curr.type === 'expense') acc[dateStr].expense += curr.amount;
      return acc;
    }, {});
    
    const lineDataArr = Object.values(groupedByDate).sort((a,b) => new Date(a.rawDate) - new Date(b.rawDate));

    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    const groupedByCategory = expenseTransactions.reduce((acc, curr) => {
      const catName = categories.find(c => c.id === curr.categoryId)?.name || 'Other';
      if (!acc[catName]) acc[catName] = 0;
      acc[catName] += curr.amount;
      return acc;
    }, {});

    const pieDataArr = Object.entries(groupedByCategory).map(([name, value]) => ({ name, value }));

    return { lineData: lineDataArr, pieData: pieDataArr };
  }, [transactions, categories]);

  const COLORS = ['#14b8a6', '#f43f5e', '#8b5cf6', '#f59e0b', '#3b82f6'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <Card>
        <CardHeader>
          <h3 className="font-semibold text-textMain">Income & Expense Trends</h3>
        </CardHeader>
        <CardContent className="h-[300px]">
          {lineData.length === 0 ? (
            <div className="h-full flex items-center justify-center text-textMuted">No data available</div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v >= 1000 ? v/1000 + 'k' : v}`} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--surface)', borderRadius: '8px', border: '1px solid var(--border)' }}
                  itemStyle={{ color: 'var(--text-main)' }}
                />
                <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} dot={{r:4}} activeDot={{r:6}} />
                <Line type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={3} dot={{r:4}} activeDot={{r:6}} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-textMain">Expenses by Category</h3>
        </CardHeader>
        <CardContent className="h-[300px]">
           {pieData.length === 0 ? (
            <div className="h-full flex items-center justify-center text-textMuted">No data available</div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--surface)', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
