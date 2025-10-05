import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock } from 'lucide-react';

interface NepalCalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
  className?: string;
}

const NepalCalendar: React.FC<NepalCalendarProps> = ({
  selectedDate,
  onDateSelect,
  selectedTime,
  onTimeSelect,
  className = ""
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [availableTimeSlots, setAvailableTimeSlots] = useState<string[]>([]);
  const [nepalHolidays, setNepalHolidays] = useState<Date[]>([]);

  // Nepal holidays for 2025 (comprehensive list)
  const nepalHolidays2025 = [
    { date: '2025-01-01', name: "New Year's Day" },
    { date: '2025-01-11', name: "Prithvi Jayanti" },
    { date: '2025-02-19', name: "Maha Shivaratri" },
    { date: '2025-03-08', name: "International Women's Day" },
    { date: '2025-03-14', name: "Nepal Sambat New Year" },
    { date: '2025-03-22', name: "Ram Navami" },
    { date: '2025-04-14', name: "Nepali New Year" },
    { date: '2025-04-19', name: "Loktantra Diwas" },
    { date: '2025-05-01', name: "International Workers' Day" },
    { date: '2025-05-05', name: "Buddha Jayanti" },
    { date: '2025-05-29', name: "Ganatantra Diwas" },
    { date: '2025-06-15', name: "Rishi Panchami" },
    { date: '2025-07-12', name: "Gai Jatra" },
    { date: '2025-08-26', name: "Krishna Janmashtami" },
    { date: '2025-09-19', name: "Constitution Day" },
    { date: '2025-09-28', name: "Indra Jatra" },
    { date: '2025-10-02', name: "Ghatasthapana" },
    { date: '2025-10-08', name: "Fulpati" },
    { date: '2025-10-09', name: "Maha Asthami" },
    { date: '2025-10-10', name: "Maha Navami" },
    { date: '2025-10-11', name: "Vijaya Dashami" },
    { date: '2025-10-15', name: "Lakshmi Puja" },
    { date: '2025-10-16', name: "Govardhan Puja" },
    { date: '2025-10-17', name: "Bhai Tika" },
    { date: '2025-11-07', name: "Chhath Puja" },
    { date: '2025-12-25', name: "Christmas Day" }
  ];

  // Generate time slots (9 AM to 6 PM, 30-minute intervals)
  const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
    "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM"
  ];

  // Initialize Nepal holidays
  useEffect(() => {
    const holidays = nepalHolidays2025.map(holiday => new Date(holiday.date));
    setNepalHolidays(holidays);
  }, []);

  // Check if a date is a holiday
  const isHoliday = (date: Date): boolean => {
    return nepalHolidays.some(holiday => 
      holiday.getDate() === date.getDate() &&
      holiday.getMonth() === date.getMonth() &&
      holiday.getFullYear() === date.getFullYear()
    );
  };

  // Check if a date is Sunday
  const isSunday = (date: Date): boolean => {
    return date.getDay() === 0;
  };

  // Check if a date is in the past
  const isPastDate = (date: Date): boolean => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  // Check if a date is available for booking
  const isDateAvailable = (date: Date): boolean => {
    return !isPastDate(date) && !isSunday(date) && !isHoliday(date);
  };

  // Get days in month
  const getDaysInMonth = (date: Date): Date[] => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: Date[] = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(new Date(year, month, -startingDayOfWeek + i + 1));
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  // Navigate months
  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      if (direction === 'prev') {
        newMonth.setMonth(prev.getMonth() - 1);
      } else {
        newMonth.setMonth(prev.getMonth() + 1);
      }
      return newMonth;
    });
  };

  // Update available time slots when date changes
  useEffect(() => {
    if (selectedDate) {
      // Simulate some time slots being unavailable (booked)
      const availableSlots = timeSlots.filter((_, index) => index % 3 !== 0);
      setAvailableTimeSlots(availableSlots);
    } else {
      setAvailableTimeSlots([]);
    }
  }, [selectedDate]);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 ${className}`}>
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigateMonth('prev')}
          className="p-2 hover:bg-blue-50 rounded-full transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-blue-600" />
        </button>
        
        <div className="flex items-center space-x-2">
          <CalendarIcon className="w-5 h-5 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-900">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </h3>
        </div>
        
        <button
          onClick={() => navigateMonth('next')}
          className="p-2 hover:bg-blue-50 rounded-full transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-blue-600" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="mb-6">
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayNames.map(day => (
            <div key={day} className={`text-center text-sm font-medium py-2 ${
              day === 'Sun' ? 'text-red-500' : 'text-gray-500'
            }`}>
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1">
          {getDaysInMonth(currentMonth).map((date, index) => {
            const isCurrentMonth = date.getMonth() === currentMonth.getMonth();
            const isSelected = selectedDate && 
              date.getDate() === selectedDate.getDate() &&
              date.getMonth() === selectedDate.getMonth() &&
              date.getFullYear() === selectedDate.getFullYear();
            const isAvailable = isDateAvailable(date);
            const isHolidayDate = isHoliday(date);
            const isSundayDate = isSunday(date);

            return (
              <button
                key={index}
                onClick={() => isAvailable && onDateSelect(date)}
                disabled={!isAvailable}
                className={`
                  h-10 w-10 text-sm rounded-lg transition-all duration-200 relative
                  ${!isCurrentMonth 
                    ? 'text-gray-300 cursor-not-allowed' 
                    : isSelected
                    ? 'bg-blue-600 text-white shadow-lg scale-105'
                    : isAvailable
                    ? 'text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer hover:scale-105'
                    : 'text-gray-400 cursor-not-allowed bg-gray-100'
                  }
                  ${isHolidayDate && isCurrentMonth ? 'bg-red-100 text-red-600' : ''}
                  ${isSundayDate && isCurrentMonth ? 'bg-gray-100 text-gray-400' : ''}
                `}
              >
                {date.getDate()}
                {isHolidayDate && isCurrentMonth && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Date Info */}
      {selectedDate && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200"
        >
          <div className="flex items-center space-x-2 mb-2">
            <CalendarIcon className="w-4 h-4 text-blue-600" />
            <h4 className="font-semibold text-blue-900">
              Selected: {selectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h4>
          </div>
          {isHoliday(selectedDate) && (
            <div className="flex items-center space-x-2 text-red-600 text-sm">
              <span>⚠️</span>
              <span>This is a holiday in Nepal</span>
            </div>
          )}
        </motion.div>
      )}

      {/* Time Slots */}
      {selectedDate && availableTimeSlots.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-2 mb-3">
            <Clock className="w-4 h-4 text-blue-600" />
            <h4 className="font-semibold text-gray-900">
              Available Time Slots
            </h4>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
            {availableTimeSlots.map(time => (
              <button
                key={time}
                onClick={() => onTimeSelect(time)}
                className={`
                  px-3 py-2 text-sm rounded-lg transition-all duration-200 font-medium
                  ${selectedTime === time
                    ? 'bg-blue-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600 hover:scale-105'
                  }
                `}
              >
                {time}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex flex-wrap gap-4 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-600 rounded"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-100 rounded"></div>
            <span>Unavailable</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-100 rounded"></div>
            <span>Holiday</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-100 rounded"></div>
            <span>Sunday (Closed)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NepalCalendar;
