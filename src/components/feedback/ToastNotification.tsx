import { useEffect } from 'react';
import { X, Check, AlertCircle } from 'lucide-react';

export type ToastType = 'success' | 'informational' | 'error';

interface ToastNotificationProps {
  id: string;
  type: ToastType;
  title: string;
  message: string;
  duration?: number;
  onClose: (id: string) => void;
}

export default function ToastNotification({
  id,
  type,
  title,
  message,
  duration = 4000,
  onClose,
}: ToastNotificationProps) {
  
  // Auto-dismiss management loop
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, duration, onClose]);

  // Color mapping maintaining strict alignment with design tokens
  const typeStyles = {
    success: {
      icon: <Check size={14} className="text-[#1E1E1E]" />,
      border: 'border-[#1E1E1E]',
    },
    informational: {
      icon: <Check size={14} className="text-[#4A4A4A]" />,
      border: 'border-[#EAE4D5]',
    },
    error: {
      icon: <AlertCircle size={14} className="text-red-800" />,
      border: 'border-red-900/30',
    }
  };

  return (
    <div 
      className={`w-full max-w-sm bg-[#FFFFFF] border ${typeStyles[type].border} p-4 shadow-sm pointer-events-auto flex items-start space-x-4 transition-all duration-300 ease-out translate-y-0 transform`}
      role="alert"
    >
      {/* Dynamic Status Icon Framing */}
      <div className="mt-0.5 p-1 bg-[#F8F7F4] rounded-none flex items-center justify-center">
        {typeStyles[type].icon}
      </div>

      {/* Informational Text Composition */}
      <div className="flex-grow">
        <h4 className="text-xs tracking-wider uppercase font-semibold text-[#1E1E1E]">
          {title}
        </h4>
        <p className="text-xs text-[#4A4A4A] mt-1 font-light leading-relaxed">
          {message}
        </p>
      </div>

      {/* Manual Dismiss Interrupter */}
      <button
        onClick={() => onClose(id)}
        className="text-[#4A4A4A]/40 hover:text-[#1E1E1E] transition-colors p-0.5"
        aria-label="Dismiss message"
      >
        <X size={14} />
      </button>
    </div>
  );
}