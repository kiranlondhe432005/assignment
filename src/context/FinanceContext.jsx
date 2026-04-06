import React, { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext();

const predefinedCategories = [
  { id: 'cat-1', name: 'Food and Dining', type: 'expense', color: '#f43f5e' },
  { id: 'cat-2', name: 'Shopping', type: 'expense', color: '#8b5cf6' },
  { id: 'cat-3', name: 'Savings', type: 'expense', color: '#10b981' },
  { id: 'cat-4', name: 'Home Appliances', type: 'expense', color: '#f59e0b' },
  { id: 'cat-5', name: 'Rent', type: 'expense', color: '#3b82f6' },
  { id: 'cat-6', name: 'Bills', type: 'expense', color: '#6366f1' },
  { id: 'cat-7', name: 'Investments', type: 'expense', color: '#14b8a6' },
  { id: 'cat-8', name: 'Family Events', type: 'expense', color: '#ec4899' },
  { id: 'cat-9', name: 'Salary', type: 'income', color: '#10b981' },
  { id: 'cat-10', name: 'Other Income', type: 'income', color: '#34d399' }
];

export const FinanceProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState({ isInitialized: false, salary: 0, salaryCreditDate: '', additionalIncome: 0 });
  const [transactions, setTransactions] = useState([]);
  const [pendingPayments, setPendingPayments] = useState([]);
  const [futureExpenses, setFutureExpenses] = useState([]);
  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState(predefinedCategories);
  const [role, setRole] = useState('admin');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const data = localStorage.getItem('fp_data_v3');
    if (data) {
      const parsed = JSON.parse(data);
      if(parsed.userProfile) setUserProfile(parsed.userProfile);
      setTransactions(parsed.transactions || []);
      setPendingPayments(parsed.pendingPayments || []);
      setFutureExpenses(parsed.futureExpenses || []);
      setNotes(parsed.notes || []);
      setCategories(parsed.categories && parsed.categories.length > 0 ? parsed.categories : predefinedCategories);
      setRole(parsed.role || 'admin');
      if(parsed.darkMode !== undefined) setDarkMode(parsed.darkMode);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('fp_data_v3', JSON.stringify({
      userProfile, transactions, pendingPayments, futureExpenses, notes, categories, role, darkMode
    }));
  }, [userProfile, transactions, pendingPayments, futureExpenses, notes, categories, role, darkMode]);

  const toggleRole = () => setRole(prev => prev === 'admin' ? 'viewer' : 'admin');
  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const initializeUser = (data) => {
    setUserProfile({ isInitialized: true, ...data });
    
    // Automatically convert Onboarding inputs into functional Transactions so graphs and totals populate instantly!
    const initTransactions = [];
    if (data.salary > 0) {
      initTransactions.push({
        id: `sal-${Date.now()}-1`,
        title: 'Monthly Salary Processing',
        amount: parseFloat(data.salary) || 0,
        type: 'income',
        categoryId: 'cat-9',
        date: new Date().toISOString().split('T')[0]
      });
    }
    if (data.additionalIncome > 0) {
      initTransactions.push({
        id: `sal-${Date.now()}-2`,
        title: 'Additional Income Credit',
        amount: parseFloat(data.additionalIncome) || 0,
        type: 'income',
        categoryId: 'cat-10',
        date: new Date().toISOString().split('T')[0]
      });
    }

    if(initTransactions.length > 0) {
       setTransactions(prev => [...initTransactions, ...prev]);
    }
  };

  // TRANSACTIONS (Full Control CRUD)
  const addTransaction = (t) => setTransactions(prev => [{...t, id: Date.now().toString()}, ...prev]);
  const editTransaction = (id, updatedT) => setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updatedT } : t));
  const deleteTransaction = (id) => setTransactions(prev => prev.filter(t => t.id !== id));

  // PENDING PAYMENTS (EMI)
  const addPendingPayment = (p) => setPendingPayments(prev => [{...p, id: Date.now().toString()}, ...prev]);
  const completePendingPayment = (id) => {
    const payment = pendingPayments.find(p => p.id === id);
    if(payment) {
      addTransaction({
        title: payment.title,
        amount: payment.amount,
        date: new Date().toISOString().split('T')[0],
        type: 'expense',
        categoryId: 'cat-6' // Defaulting to 'Bills' roughly
      });
      setPendingPayments(prev => prev.filter(p => p.id !== id));
    }
  };
  const deletePendingPayment = (id) => setPendingPayments(prev => prev.filter(p => p.id !== id));

  // FUTURE EXPENSES
  const addFutureExpense = (f) => setFutureExpenses(prev => [{...f, id: Date.now().toString()}, ...prev]);
  const deleteFutureExpense = (id) => setFutureExpenses(prev => prev.filter(f => f.id !== id));

  // NOTES
  const addNote = (n) => setNotes(prev => [{...n, id: Date.now().toString()}, ...prev]);
  const deleteNote = (id) => setNotes(prev => prev.filter(n => n.id !== id));

  // CATEGORIES
  const addCategory = (c) => setCategories(prev => [...prev, {...c, id: `cat-custom-${Date.now()}`}]);

  // ONLINE SYNC (Mock)
  const importOnlineData = () => {
    const mockExternal = [
      { id: `ext-${Date.now()}-1`, title: 'Amazon Purchase', amount: 1500, date: new Date().toISOString().split('T')[0], type: 'expense', categoryId: 'cat-2', isImported: true },
      { id: `ext-${Date.now()}-2`, title: 'Zomato Order', amount: 450, date: new Date().toISOString().split('T')[0], type: 'expense', categoryId: 'cat-1', isImported: true }
    ];
    setTransactions(prev => [...mockExternal, ...prev]);
  };

  return (
    <FinanceContext.Provider value={{
      userProfile, transactions, pendingPayments, futureExpenses, notes, categories,
      role, darkMode, toggleRole, toggleDarkMode,
      initializeUser, addTransaction, editTransaction, deleteTransaction,
      addPendingPayment, completePendingPayment, deletePendingPayment,
      addFutureExpense, deleteFutureExpense,
      addNote, deleteNote, addCategory, importOnlineData
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);
