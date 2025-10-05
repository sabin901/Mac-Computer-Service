import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingDashboard from '@/components/BookingDashboard';

const BookingManagement: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <BookingDashboard />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default BookingManagement;
