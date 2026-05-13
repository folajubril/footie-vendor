import React, { useState } from 'react';
import EyeOpenIcon from '@/components/SVG/eyeOpen';

interface InputProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  icon?: React.ReactNode;
  onIconClick?: () => void;
  name?: string;
}

export default function Input({ type = 'text', placeholder, value, onChange, className = '', icon, onIconClick, name }: InputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const handleIconClick = () => {
    if (type === 'password') {
      setShowPassword(!showPassword);
    }
    onIconClick?.();
  };

  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className="relative w-full">
      <input
        type={inputType}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full text-[#0A0D14] text-[14px] placeholder:text-[#868C98] h-10 bg-white border border-[#E2E4E9] rounded-[10px] shadow-[0px_1px_2px_0px_#E4E5E73D] pt-2.5 pr-10 pb-2.5 pl-3 ${className}`}
      />
      {(icon || type === 'password') && (
        <button
          type="button"
          onClick={handleIconClick}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
        >
          {icon || <EyeOpenIcon />}
        </button>
      )}
    </div>
  );
}