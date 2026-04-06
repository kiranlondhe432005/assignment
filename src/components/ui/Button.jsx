import React from 'react';
import { motion } from 'framer-motion';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold outline-none disabled:opacity-50 disabled:cursor-not-allowed rounded-xl px-5 py-2.5';
  
  const variants = {
    primary: 'bg-gradient-to-r from-teal-400 to-teal-600 text-white shadow-lg shadow-teal-500/40 border border-teal-400/50',
    secondary: 'bg-white dark:bg-surface text-teal-700 dark:text-teal-300 shadow-md shadow-slate-200 dark:shadow-slate-900 border border-border',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-500/40 border border-red-400/50',
    outline: 'border-2 border-teal-500 text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/40',
    ghost: 'text-textMuted hover:text-textMain hover:bg-surface',
  };

  return (
    <motion.button 
      whileHover={{ scale: props.disabled ? 1 : 1.02, y: props.disabled ? 0 : -2 }}
      whileTap={{ scale: props.disabled ? 1 : 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </motion.button>
  );
};
