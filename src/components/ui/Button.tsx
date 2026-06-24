import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'text';
  isLoading?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  isLoading = false,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  
  // Base visual structure emphasizing tracking-widest typography
  const baseStyle = 'text-xs tracking-[0.2em] uppercase font-medium py-4 px-6 rounded-none transition-luxury duration-300 w-full md:w-auto flex items-center justify-center space-x-2 border cursor-pointer';
  
  const variants = {
    primary: 'bg-[#1E1E1E] text-[#FFFFFF] border-[#1E1E1E] hover:bg-[#4A4A4A] hover:border-[#4A4A4A] disabled:bg-[#4A4A4A]/20 disabled:border-transparent disabled:text-[#4A4A4A]/40',
    secondary: 'bg-transparent text-[#1E1E1E] border-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-[#FFFFFF] disabled:border-[#EAE4D5] disabled:text-[#4A4A4A]/30',
    text: 'bg-transparent text-[#4A4A4A] border-transparent hover:text-[#1E1E1E] py-2 px-0 w-auto inline-flex border-b hover:border-[#1E1E1E]'
  };

  return (
    <button
      disabled={disabled || isLoading}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className={isLoading ? 'opacity-30' : 'opacity-100'}>
        {children}
      </span>
      {isLoading && (
        <span className="text-[10px] tracking-wider text-[#4A4A4A]/60 animate-pulse lowercase ml-2">
          (processing...)
        </span>
      )}
    </button>
  );
}