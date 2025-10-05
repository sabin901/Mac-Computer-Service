import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SimpleBookingForm from "@/components/SimpleBookingForm";
import NepalCalendar from "@/components/NepalCalendar";

const IPhoneModelRepair = () => {
  const { model } = useParams();
  const [selectedIssue, setSelectedIssue] = useState("screen");
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Mock data for different iPhone models
  const modelData = {
    "16-pro-max": {
      name: "iPhone 16 Pro Max",
      image: "/images/herobar/iPhone 16 Pro Max.jpg",
      basePrice: 300
    },
    "15-pro-max": {
      name: "iPhone 15 Pro Max", 
      image: "/images/herobar/iPhone 17 Pro.jpg",
      basePrice: 280
    },
    "14-pro-max": {
      name: "iPhone 14 Pro Max",
      image: "/images/herobar/iphone 14 pro max.jpg", 
      basePrice: 250
    }
  };

  const currentModel = modelData[model as keyof typeof modelData] || modelData["16-pro-max"];

  const repairServices = [
    {
      id: "screen",
      name: "Screen/LCD Replacement",
      description: "Replace cracked or damaged screen with genuine parts",
      duration: "45-120 minutes",
      prices: {
        standard: currentModel.basePrice,
        premium: currentModel.basePrice + 50,
        original: "N/A"
      }
    },
    {
      id: "battery", 
      name: "Battery Replacement",
      description: "Replace worn battery with new genuine battery",
      duration: "30-60 minutes",
      prices: {
        standard: 80,
        premium: 100,
        original: 120
      }
    },
    {
      id: "camera",
      name: "Camera Replacement", 
      description: "Fix camera issues with component replacement",
      duration: "60-90 minutes",
      prices: {
        standard: 150,
        premium: 180,
        original: 220
      }
    },
    {
      id: "housing",
      name: "Rear Glass Cover/Housing",
      description: "Replace cracked back glass or housing",
      duration: "60-120 minutes", 
      prices: {
        standard: 120,
        premium: 150,
        original: 180
      }
    },
    {
      id: "motherboard",
      name: "Motherboard Repair",
      description: "Component-level motherboard repair and replacement",
      duration: "2-4 hours",
      prices: {
        standard: 200,
        premium: 250,
        original: 300
      }
    }
  ];

  const currentService = repairServices.find(s => s.id === selectedIssue) || repairServices[0];


  // Handle booking form submission
  const handleBookingSuccess = () => {
    setShowBookingForm(false);
    // You could show a success message or redirect
    console.log('Booking created successfully');
  };


  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-[#f5e6d3] mb-2">
            {currentModel.name} Repair Service
          </h1>
          <p className="text-lg text-[#f5e6d3]/80">
            Professional repair with genuine parts and expert technicians
          </p>
        </div>
      </section>

      {/* Repair Issue Selection */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Select Phone Issue</h2>
            <p className="text-gray-600">Choose the type of repair you need</p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto mb-12">
            {repairServices.map((service, index) => (
              <motion.button
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onClick={() => setSelectedIssue(service.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedIssue === service.id
                    ? 'bg-[#1e3a5f] text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {service.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Service Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">{currentModel.name} {currentService.name}</h2>
              
              <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#1e3a5f] mb-2">Pricing</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Standard Replacement:</span>
                        <span className="font-semibold">Call for price</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Premium LCD:</span>
                        <span className="font-semibold">Call for price</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Original Apple:</span>
                        <span className="font-semibold">Call for price</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-[#1e3a5f] mb-2">Estimated Duration</h3>
                    <p className="text-gray-600">{currentService.duration}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-[#1e3a5f] mb-2">Service Includes</h3>
                    <p className="text-gray-600">Free diagnostic and consultation before Apple device repair or service.</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <button className="flex items-center text-green-700 font-medium">
                  <span className="mr-2">💬</span>
                  My device issue not listed here? Let's Chat Now
                </button>
              </div>

              {/* Repair Process Images */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Repair Process</h3>
                <div className="flex space-x-4 overflow-x-auto">
                  {[1, 2, 3, 4, 5].map((step) => (
                    <div key={step} className="flex-shrink-0 w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-500">Step {step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center"
            >
              <div className="w-80 h-80 bg-white rounded-full shadow-2xl flex items-center justify-center">
                <img
                  src={currentModel.image}
                  alt={currentModel.name}
                  className="w-64 h-64 object-cover rounded-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Schedule Service */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Schedule Your Service</h2>
            <p className="text-lg text-gray-600">Free Diagnostic and consultation before Apple device repair or service.</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Nepal Calendar - Inline Component */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border-4 border-red-500">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 bg-blue-600 rounded"></div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      Select Date & Time
                    </h3>
                  </div>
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
                    {Array.from({ length: 31 }, (_, i) => i + 1).map(day => {
                      const isSunday = day % 7 === 5; // Approximate Sunday calculation
                      const isAvailable = !isSunday && day > 3; // Mock availability
                      const isSelected = selectedDate && selectedDate.getDate() === day;

                      return (
                        <button
                          key={day}
                          onClick={() => isAvailable && setSelectedDate(new Date(2025, 9, day))}
                          disabled={!isAvailable}
                          className={`
                            h-10 w-10 text-sm rounded-lg transition-all duration-200
                            ${isSelected
                              ? 'bg-blue-600 text-white shadow-lg scale-105'
                              : isAvailable
                              ? 'text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer hover:scale-105'
                              : 'text-gray-400 cursor-not-allowed bg-gray-100'
                            }
                            ${isSunday ? 'bg-gray-100 text-gray-400' : ''}
                          `}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Date Info */}
                {selectedDate && (
                  <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-2">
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
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Available Time Slots
                    </h4>
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                      {["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM"].map(time => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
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
                  </div>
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
                      <span>Sunday (Closed)</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Service Summary */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-4">Service Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-600">Booking {currentModel.name} Repair</p>
                    <p className="text-sm text-gray-500">Service: {currentService.name}</p>
                    <p className="text-sm text-gray-500">Price: Call for price</p>
                    <Link to="#" className="text-blue-600 hover:underline">More details</Link>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <button 
                      onClick={() => setShowBookingForm(true)}
                      disabled={!selectedDate || !selectedTime}
                      className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors"
                    >
                      {selectedDate && selectedTime ? 'Book Appointment' : 'Select Date & Time'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Floating Action Buttons */}
      <div className="fixed right-6 bottom-6 flex flex-col space-y-4 z-50">
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="w-12 h-12 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center"
        >
          📞
        </motion.button>
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="w-12 h-12 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg flex items-center justify-center"
        >
          💬
        </motion.button>
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="px-4 py-2 bg-black hover:bg-gray-800 text-white text-sm font-medium rounded-lg shadow-lg"
        >
          Contact us
        </motion.button>
      </div>

      {/* Simple Booking Form Modal */}
      <SimpleBookingForm
        isOpen={showBookingForm}
        onClose={() => setShowBookingForm(false)}
        onSuccess={handleBookingSuccess}
        selectedDate={selectedDate}
        selectedTime={selectedTime}
      />

      <Footer />
    </div>
  );
};

export default IPhoneModelRepair;
