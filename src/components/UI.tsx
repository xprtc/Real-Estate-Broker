import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BentoTileProps {
  children: React.ReactNode;
  className?: string;
  span?: 'col-1' | 'col-2' | 'row-1' | 'row-2';
}

export const BentoTile: React.FC<BentoTileProps> = ({ children, className, span }) => {
  return (
    <div className={cn(
      "rounded-3xl p-6 bg-white border border-black/5 shadow-sm transition-all hover:shadow-md",
      span === 'col-2' && "md:col-span-2",
      span === 'row-2' && "md:row-span-2",
      className
    )}>
      {children}
    </div>
  );
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  className, 
  variant = 'primary', 
  size = 'md',
  ...props 
}) => {
  const variants = {
    primary: "signature-gradient text-white shadow-lg shadow-primary/20",
    secondary: "bg-accent text-primary",
    outline: "border-2 border-primary text-primary hover:bg-primary/5",
    ghost: "text-ink hover:bg-black/5"
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg font-semibold"
  };

  return (
    <button 
      className={cn(
        "rounded-full transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
