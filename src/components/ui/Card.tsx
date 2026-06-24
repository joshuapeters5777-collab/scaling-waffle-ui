import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Card({ children, className = '', onClick }: CardProps) {
  return (
    <div 
      onClick={onClick}
      className={`bg-[#FFFFFF] border border-[#EAE4D5] rounded-none p-6 transition-luxury ${
        onClick ? 'cursor-pointer hover:border-[#1E1E1E]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

// Sub-components to enforce structural styling patterns cleanly
Card.Image = function CardImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className="aspect-[4/5] w-full bg-[#F8F7F4] overflow-hidden -mx-6 -mt-6 border-b border-[#EAE4D5]">
      <img 
        src={src} 
        alt={alt} 
        className={`w-full h-full object-cover object-center transition-transform duration-700 hover:scale-102 ${className}`}
        loading="lazy"
      />
    </div>
  );
};

Card.Content = function CardContent({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`pt-6 ${className}`}>{children}</div>;
};