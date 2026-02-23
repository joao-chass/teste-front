import { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, className = '', id, ...props }: InputProps) {
  const inputId = id;
  
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium mb-1">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`
          placeholder:text-lime-400
          text-lime-600
          w-full px-3 py-2 border rounded-full shadow-sm  bg-white
          focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-llime-500
          ${error ? 'border-red-500' : 'border-lime-300'}
          ${className}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}