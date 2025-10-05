import React, { useState } from 'react';
import EnhancedCalendar from '@/components/EnhancedCalendar';

const CalendarTest = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">Enhanced Calendar Test</h1>
        
        <EnhancedCalendar
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
          selectedTime={selectedTime}
          onTimeSelect={setSelectedTime}
        />
        
        <div className="mt-8 p-4 bg-white rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Selected Details:</h2>
          <p><strong>Date:</strong> {selectedDate ? selectedDate.toLocaleDateString() : 'None'}</p>
          <p><strong>Time:</strong> {selectedTime || 'None'}</p>
        </div>
      </div>
    </div>
  );
};

export default CalendarTest;
