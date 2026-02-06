import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  // Rounded for modern CTA/pill feel with room for hover transforms
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-wider transition duration-200 ease-out transform rounded-2xl font-display will-change-transform";
  
  const variants = {
    // Primary: Lime background, Black text (Essential for accessibility/brand)
    // Updated hover glow to match new #DDF81D (221, 248, 29)
    primary: "bg-brand-accent text-brand-black shadow-brand-lime/50 hover:scale-105 active:scale-95 hover:bg-[#cce82e] border border-transparent",
    secondary: "bg-white text-brand-black hover:bg-gray-100 border border-transparent",
    outline: "bg-transparent border border-white/20 text-white hover:border-brand-accent hover:text-brand-accent"
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthStyle} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};
