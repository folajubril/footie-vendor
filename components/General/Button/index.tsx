import React from 'react';

interface ButtonProps {
  children?: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  disabled?: boolean;
  variant?: 'primary' | 'neutral';
}

export default function Button({ children, onClick, type = 'button', className = '', disabled = false, variant = 'primary' }: ButtonProps) {
  const isNeutral = variant === 'neutral';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={` ${className} h-10 rounded-[10px] gap-1 pt-2.5 pr-2 pb-2.5 pl-2.5 font-medium text-[14px] cursor-pointer ${isNeutral ? 'bg-[#F6F8FA] text-[#CDD0D5] border-0' : 'border text-white'} `}
      style={!isNeutral ? {
        background: 'linear-gradient(0deg, #365903, #365903), linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 100%)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderImageSource: 'linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 100%)',
        borderImageSlice: 1
      } : {}}
    >
      {children}
    </button>
  );
}