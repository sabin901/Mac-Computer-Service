import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SimpleBookingForm from "@/components/SimpleBookingForm";
import DynamicCalendar from "@/components/DynamicCalendar";

const LaptopModelRepair = () => {
  const { brand } = useParams();
  const [selectedIssue, setSelectedIssue] = useState("screen");
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Mock data for different laptop brands
  const brandData = {
    "dell": {
      name: "Dell Laptop",
      image: "/images/herobar/laptop.jpg",
      basePrice: 15000
    },
    "hp": {
      name: "HP Laptop", 
      image: "/images/herobar/laptop.jpg",
      basePrice: 14000
    },
    "lenovo": {
      name: "Lenovo Laptop",
      image: "/images/herobar/laptop.jpg", 
      basePrice: 13000
    },
    "asus": {
      name: "ASUS Laptop",
      image: "/images/herobar/laptop.jpg", 
      basePrice: 16000
    }
  };

  const currentBrand = brandData[brand as keyof typeof brandData] || brandData["dell"];

  const repairServices = [
    {
      id: "screen",
      name: "Screen Replacement",
      description: "Replace cracked or damaged screen with genuine parts",
      duration: "1-2 hours",
      prices: {
        standard: currentBrand.basePrice,
        premium: currentBrand.basePrice + 3000,
        original: "N/A"
      }
    },
    {
      id: "battery",
      name: "Battery Replacement",
      description: "Replace worn-out battery with high-quality replacement",
      duration: "30-45 minutes",
      prices: {
        standard: 8000,
        premium: 10000,
        original: 12000
      }
    },
    {
      id: "keyboard",
      name: "Keyboard Repair",
      description: "Fix keyboard issues and key replacement",
      duration: "45-60 minutes",
      prices: {
        standard: 6000,
        premium: 8000,
        original: 10000
      }
    },
    {
      id: "motherboard",
      name: "Motherboard Repair",
      description: "Component-level motherboard repair and replacement",
      duration: "2-4 hours",
      prices: {
        standard: 20000,
        premium: 25000,
        original: 30000
      }
    }
  ];

  const currentService = repairServices.find(s => s.id === selectedIssue) || repairServices[0];

  // Handle booking form submission
  const handleBookingSuccess = () => {
    setShowBookingForm(false);
    console.log('Booking created successfully');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Banner */}
      <section className="text-white py-16" style={{ backgroundColor: '#1A3042' }}>
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            {currentBrand.name} Repair Service
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl" style={{ color: '#F5F5DC' }}
          >
            Professional repair with genuine parts and expert technicians
          </motion.p>
        </div>
      </section>

      {/* Issue Selection */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold mb-4 text-gray-800">Select Laptop Issue</h2>
            <p className="text-gray-600">Choose the type of repair you need</p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {repairServices.map((service) => (
              <motion.button
                key={service.id}
                onClick={() => setSelectedIssue(service.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedIssue === service.id
                    ? 'text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-teal-50 hover:text-teal-600 shadow-md'
                }`}
                style={selectedIssue === service.id ? { backgroundColor: '#0F766E' } : {}}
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
              <h2 className="text-3xl font-bold mb-6 text-gray-800">{currentBrand.name} {currentService.name}</h2>
              
              <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Pricing</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Standard Replacement:</span>
                        <span className="font-semibold text-gray-800">Call for Price</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Premium Quality:</span>
                        <span className="font-semibold text-gray-800">Call for Price</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Original Parts:</span>
                        <span className="font-semibold text-gray-800">N/A</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Estimated Duration</h3>
                    <p className="text-gray-600">{currentService.duration}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">Service Includes</h3>
                    <p className="text-gray-600">Free diagnostic and consultation before laptop repair or service.</p>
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
                <h3 className="text-lg font-semibold mb-4 text-gray-800">Repair Process</h3>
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
                  src={currentBrand.image}
                  alt={currentBrand.name}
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Schedule Your Service</h2>
            <p className="text-lg text-gray-600">Free Diagnostic and consultation before laptop repair or service.</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Dynamic Calendar - 12 Months Navigation */}
              <DynamicCalendar
                selectedDate={selectedDate}
                onDateSelect={setSelectedDate}
                selectedTime={selectedTime}
                onTimeSelect={setSelectedTime}
                className="mb-8"
              />
              
              {/* Service Summary */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Service Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-600">Booking {currentBrand.name} Repair</p>
                    <p className="text-sm text-gray-500">Service: {currentService.name}</p>
                    <p className="text-sm text-gray-500">Price: Call for Quote</p>
                    <Link to="#" className="text-blue-600 hover:underline">More details</Link>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <button 
                      onClick={() => setShowBookingForm(true)}
                      disabled={!selectedDate || !selectedTime}
                      className="w-full disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors"
                      style={{ backgroundColor: '#0F766E' }}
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

export default LaptopModelRepair;
