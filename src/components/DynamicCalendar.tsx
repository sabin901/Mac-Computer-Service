import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DynamicCalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
  className?: string;
}

const DynamicCalendar: React.FC<DynamicCalendarProps> = ({
  selectedDate,
  onDateSelect,
  selectedTime,
  onTimeSelect,
  className = ""
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(2025);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const checkIsSunday = (day: number, month: number, year: number) => {
    return new Date(year, month, day).getDay() === 0;
  };

  const isDateAvailable = (day: number, month: number, year: number) => {
    const date = new Date(year, month, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Don't allow past dates
    if (date < today) return false;
    
    // Don't allow Sundays
    if (checkIsSunday(day, month, year)) return false;
    
    return true;
  };

  const isDateSelected = (day: number, month: number, year: number) => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === month &&
      selectedDate.getFullYear() === year
    );
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    } else {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    }
  };

  const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
    "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM"
  ];

  const renderCalendarDays = () => {
    const days = [];
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const daysInCurrentMonth = daysInMonth(currentMonth, currentYear);

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div key={`empty-${i}`} className="h-10 w-10"></div>
      );
    }

    // Add days of the month
    for (let day = 1; day <= daysInCurrentMonth; day++) {
      const isAvailable = isDateAvailable(day, currentMonth, currentYear);
      const isSelected = isDateSelected(day, currentMonth, currentYear);
      const isSunday = checkIsSunday(day, currentMonth, currentYear);

      days.push(
        <button
          key={day}
          onClick={() => isAvailable && onDateSelect(new Date(currentYear, currentMonth, day))}
          disabled={!isAvailable}
          className={`
            h-10 w-10 text-sm rounded-lg transition-all duration-200
            ${isSelected
              ? 'text-white shadow-lg scale-105'
              : isAvailable
              ? 'text-gray-700 hover:bg-teal-50 hover:text-teal-600 cursor-pointer hover:scale-105'
              : 'text-gray-400 cursor-not-allowed bg-gray-100'
            }
            ${isSunday ? 'bg-gray-100 text-gray-400' : ''}
          `}
          style={isSelected ? { backgroundColor: '#0F766E' } : {}}
        >
          {day}
        </button>
      );
    }

    return days;
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 border-2 border-blue-200 ${className}`}>
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 bg-blue-600 rounded"></div>
          <h3 className="text-xl font-semibold text-gray-800">
            Select Date & Time
          </h3>
        </div>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigateMonth('prev')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        
        <h4 className="text-lg font-semibold text-gray-800">
          {monthNames[currentMonth]} {currentYear}
        </h4>
        
        <button
          onClick={() => navigateMonth('next')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="mb-6">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className={`text-center text-sm font-medium py-2 ${
              day === 'Sun' ? 'text-red-500' : 'text-gray-500'
            }`}>
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {renderCalendarDays()}
        </div>
      </div>

      {/* Selected Date Info */}
      {selectedDate && (
        <div className="mb-6 p-4 rounded-lg border border-gray-200 bg-gray-50">
          <h4 className="font-semibold mb-2 text-gray-800">
            Selected: {selectedDate.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h4>
        </div>
      )}

      {/* Time Slots */}
      {selectedDate && (
        <div>
          <h4 className="font-semibold mb-3 text-gray-800">
            Available Time Slots
          </h4>
          <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
            {timeSlots.map(time => (
              <button
                key={time}
                onClick={() => onTimeSelect(time)}
                className={`
                  px-3 py-2 text-sm rounded-lg transition-all duration-200 font-medium
                  ${selectedTime === time
                    ? 'text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-teal-50 hover:text-teal-600 hover:scale-105'
                  }
                `}
                style={selectedTime === time ? { backgroundColor: '#0F766E' } : {}}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex flex-wrap gap-4 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: '#0F766E' }}></div>
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-100 rounded"></div>
            <span>Sunday (Closed)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-100 rounded"></div>
            <span>Past Dates</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DynamicCalendar;
