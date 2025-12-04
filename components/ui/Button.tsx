import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  children, 
  ...props 
}) => {
  const baseStyles = "font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:translate-y-1 active:shadow-none";
  
  const variants = {
    // Gradient Pink -> Cyan with hard shadow
    primary: "bg-gradient-to-r from-proton-pink to-proton-cyan text-[#10002b] shadow-[4px_4px_0px_rgba(255,255,255,0.8)] hover:shadow-[6px_6px_0px_rgba(255,255,255,1)] border border-white/20 hover:brightness-110",
    
    // Dark Surface with Cyan Border
    secondary: "bg-proton-surface text-proton-cyan border border-proton-cyan shadow-[2px_2px_0px_#01cdfe] hover:bg-proton-cyan/20",
    
    // Transparent with Pink Border
    outline: "bg-transparent border-2 border-proton-pink text-proton-pink hover:bg-proton-pink hover:text-[#10002b] shadow-[0_0_10px_rgba(255,113,206,0.2)] hover:shadow-[0_0_20px_rgba(255,113,206,0.6)]",
    
    // Ghost
    ghost: "bg-transparent hover:bg-white/10 text-gray-300 hover:text-white"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-10 py-4 text-base"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};