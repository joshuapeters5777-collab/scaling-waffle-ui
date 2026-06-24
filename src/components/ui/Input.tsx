import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  id,
  className = '',
  type = 'text',
  ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col space-y-1.5">
      <label 
        htmlFor={id} 
        className="text-[11px] tracking-widest text-[#4A4A4A] uppercase font-medium"
      >
        {label}
      </label>
      <input
        id={id}
        ref={ref}
        type={type}
        className={`w-full bg-[#FFFFFF] border border-[#EAE4D5] px-4 py-3 text-sm text-[#1E1E1E] font-light placeholder-[#4A4A4A]/30 rounded-none focus:outline-none focus:border-[#1E1E1E] transition-luxury ${
          error ? 'border-red-900/40 focus:border-red-900' : ''
        } ${className}`}
        {...props}
      />
      {error && (
        <span className="text-[11px] text-red-900/80 font-light tracking-wide mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;