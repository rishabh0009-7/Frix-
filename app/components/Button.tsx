import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  onClick?: () => void;
}

export default function Button({ 
  children, 
  variant = 'primary', 
  className = '',
  onClick 
}: ButtonProps) {
  const baseStyles = "px-5 py-2.5 rounded-sm text-sm font-medium transition-colors inline-block";
  
  const variantStyles = {
    primary: "bg-[#a5f60a] text-black hover:bg-[#8fd008]",
    secondary: "bg-transparent text-white border border-[#3c3c3c] hover:border-[#8e8e8e]"
  };

  return (
    <button 
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}