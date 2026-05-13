import React, { useState, useEffect, useRef } from 'react';

interface CalendarProps {
  onDateSelect: (date: string) => void;
  onClose: () => void;
  defaultDate?: Date;
}

export default function Calendar({ onDateSelect, onClose, defaultDate }: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(defaultDate || new Date(1990, 0, 1));
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);
  
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handleDateClick = (day: number) => {
    const selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const formattedDate = `${day.toString().padStart(2, '0')} - ${(selectedDate.getMonth() + 1).toString().padStart(2, '0')} - ${selectedDate.getFullYear()}`;
    onDateSelect(formattedDate);
    onClose();
  };

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = [];

  // Empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} className="w-8 h-8"></div>);
  }

  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(
      <button
        key={day}
        onClick={() => handleDateClick(day)}
        className="w-8 h-8 text-sm hover:bg-[#365903] hover:text-white rounded flex items-center justify-center"
      >
        {day}
      </button>
    );
  }

  return (
    <div ref={calendarRef} className="absolute top-full left-0 mt-1 bg-white border border-[#E2E4E9] rounded-[10px] shadow-[0px_4px_12px_0px_#0E121B1A] p-4 z-50">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => navigateMonth(-1)} className="text-[#365903] hover:bg-gray-100 p-1 rounded">
          ←
        </button>
        <div className="flex gap-2">
          <select 
            value={currentDate.getMonth()} 
            onChange={(e) => setCurrentDate(new Date(currentDate.getFullYear(), parseInt(e.target.value), 1))}
            className="text-[14px] font-medium text-[#0A0D14] bg-white border border-[#E2E4E9] rounded-[6px] px-2 py-1 outline-none cursor-pointer hover:border-[#365903] focus:border-[#365903]"
          >
            {monthNames.map((month, index) => (
              <option key={index} value={index}>{month}</option>
            ))}
          </select>
          <select 
            value={currentDate.getFullYear()} 
            onChange={(e) => setCurrentDate(new Date(parseInt(e.target.value), currentDate.getMonth(), 1))}
            className="text-[14px] font-medium text-[#0A0D14] bg-white border border-[#E2E4E9] rounded-[6px] px-2 py-1 outline-none cursor-pointer hover:border-[#365903] focus:border-[#365903]"
          >
            {Array.from({length: 80}, (_, i) => 2024 - i).map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
        <button onClick={() => navigateMonth(1)} className="text-[#365903] hover:bg-gray-100 p-1 rounded">
          →
        </button>
      </div>
      
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
          <div key={`${day}-${index}`} className="w-8 h-8 text-xs text-[#868C98] flex items-center justify-center font-medium">
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1">
        {days}
      </div>
    </div>
  );
}