import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { X } from 'lucide-react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export default function Drawer({ isOpen, onClose, title, children }: DrawerProps) {
  
  // Intercept scroll bleeding when context frame overlays active body canvas
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Semi-transparent blur sheet backdrop overlay */}
      <div 
        className="absolute inset-0 bg-[#1E1E1E]/30 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F8F7F4] border-l border-[#EAE4D5] flex flex-col shadow-xl">
          
          {/* Header composition framing context */}
          <div className="h-20 px-6 border-b border-[#EAE4D5] flex items-center justify-between bg-[#FFFFFF]">
            <h2 className="text-sm tracking-[0.20em] uppercase font-serif-editorial text-[#1E1E1E]">
              {title}
            </h2>
            <button 
              onClick={onClose}
              className="p-2 text-[#4A4A4A] hover:text-[#1E1E1E] transition-colors cursor-pointer"
              aria-label="Close sheet panel"
            >
              <X size={16} strokeWidth={1.5} />
            </button>
          </div>

          {/* Dynamic inner window viewport layout wrapper */}
          <div className="flex-1 overflow-y-auto p-6">
            {children}
          </div>
          
        </div>
      </div>
    </div>
  );
}