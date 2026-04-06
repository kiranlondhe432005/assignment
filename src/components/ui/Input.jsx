import React from 'react';

export const Input = ({ label, id, error, className = '', ...props }) => {
  return (
    <div className={`flex flex-col space-y-1 ${className}`}>
      {label && <label htmlFor={id} className="text-sm font-medium text-textMuted">{label}</label>}
      <input
        id={id}
        className={`px-3 py-2 border rounded-md bg-surface text-textMain placeholder-teal-600/50 outline-none transition-all
          ${error ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-border focus:border-teal-500 focus:ring-1 focus:ring-teal-500'}`}
        {...props}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};
