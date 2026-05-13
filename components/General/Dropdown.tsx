import React, { useState, useRef, useEffect } from 'react';
import ChevronDownNoOutline from '@/components/SVG/chevronDownNoOutline';

interface DropdownItem {
    label: string;
    value: string;
}

interface DropdownProps {
    label?: string; // Floating label or top label if needed, but design shows placeholder behavior
    placeholder?: string;
    options: DropdownItem[];
    value?: string;
    onChange: (value: string) => void;
    required?: boolean;
}

export default function Dropdown({ placeholder = 'Select...', options, value, onChange, required }: DropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find((opt) => opt.value === value);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative w-full" ref={dropdownRef}>
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full h-10 bg-white border border-[#E2E4E9] rounded-[10px] shadow-[0px_1px_2px_0px_#E4E5E73D] px-3 flex items-center justify-between cursor-pointer ${isOpen ? 'border-[#365903] ring-1 ring-[#365903]' : ''
                    }`}
            >
                <span className={`text-[14px] ${selectedOption ? 'text-[#0A0D14]' : 'text-[#868C98]'}`}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                <div className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDownNoOutline width="10" height="6" fill="#525866" />
                </div>
            </div>

            {isOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-[#E2E4E9] rounded-[10px] shadow-lg max-h-60 overflow-auto py-1">
                    {options.map((option) => (
                        <div
                            key={option.value}
                            onClick={() => {
                                onChange(option.value);
                                setIsOpen(false);
                            }}
                            className={`px-3 py-2 text-[14px] cursor-pointer hover:bg-[#F6F8FA] text-[#0A0D14] ${value === option.value ? 'bg-[#F6F8FA] font-medium' : ''
                                }`}
                        >
                            {option.label}
                        </div>
                    ))}
                    {/* "Create new category" action specific to the design, can be passed as a prop or special case 
               For generic dropdown, maybe just options. But if we want the special action:
               We can allow a custom footer or just append it here if hardcoded for now or use a specialized component.
               I'll add a check or just assume it's part of options for now, OR add a special footer prop.
               For this specific task, I'll add hardcoded logic or check if 'create_new' is a value?
               Better: Pass `footer` prop. But for simplicity let's stick to options. 
               The design shows "+ Create new category" at the bottom.
           */}
                    <div className="border-t border-[#E2E4E9] mt-1 pt-1">
                        <div className="px-3 py-2 text-[14px] cursor-pointer hover:bg-[#F6F8FA] text-[#365903] flex items-center gap-2 font-medium">
                            <span>+</span> Create new category
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
