import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const RepairEntry = () => {
  const deviceCategories = [
    {
      name: "iPhone",
      icon: "📱",
      image: "/images/Iphone.jpg",
      link: "/repairs/iphone",
      description: "iPhone Repair Services"
    },
    {
      name: "iPad", 
      icon: "📱",
      image: "/images/iPads_browse.jpg",
      link: "/repairs/ipad",
      description: "iPad Repair Services"
    },
    {
      name: "MacBook",
      icon: "💻", 
      image: "/images/macbook.jpg",
      link: "/repairs/macbook",
      description: "MacBook Repair Services"
    },
    {
      name: "iMac",
      icon: "🖥️",
      image: "/images/repair.jpg", 
      link: "/repairs/imac",
      description: "iMac Repair Services"
    },
    {
      name: "Apple Watch",
      icon: "⌚",
      image: "/images/watch_m.jpg",
      link: "/repairs/watch", 
      description: "Apple Watch Repair Services"
    },
    {
      name: "Laptop",
      icon: "💻",
      image: "/images/repair.jpg",
      link: "/repairs/laptop",
      description: "General Laptop Repair Services"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Banner */}
      <section className="text-white py-16" style={{ backgroundColor: '#1A3042' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            The Premium Apple Repair in Kathmandu
          </h1>
          <p className="text-lg" style={{ color: '#F5F5DC' }}>
            Expert repairs with genuine parts and certified technicians
          </p>
        </div>
      </section>

      {/* Device Selection Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Select Your Device</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose your device type to see available repair services and pricing
            </p>
          </motion.div>

          {/* Device Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {deviceCategories.map((device, index) => (
              <motion.div
                key={device.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link 
                  to={device.link}
                  className="group block text-center"
                >
                  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 hover:-translate-y-2">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl text-white group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: '#1A3042' }}>
                      {device.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 transition-colors" style={{ color: '#1A3042' }}>
                      {device.name}
                    </h3>
                    <p className="text-sm text-gray-600 transition-colors" style={{ color: '#2A4052' }}>
                      {device.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us for Apple Repair in Kathmandu?</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: "🔧",
                title: "Expert Technicians",
                description: "Certified Apple repair specialists with years of experience in chip-level repairs and component replacement."
              },
              {
                icon: "🛡️",
                title: "Genuine Parts",
                description: "We use only genuine Apple parts and premium quality components to ensure your device works perfectly."
              },
              {
                icon: "⚡",
                title: "Fast Turnaround",
                description: "Most repairs completed within 24-48 hours. Express service available for urgent repairs."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl text-white" style={{ backgroundColor: '#1A3042' }}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16" style={{ backgroundColor: '#1A3042' }}>
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#F5F5DC' }}>
              Ready to Get Your Device Fixed?
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: '#F5F5DC' }}>
              Book your repair appointment today and get your Apple device back to perfect working condition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/book"
                className="inline-flex items-center justify-center px-8 py-4 font-semibold rounded-lg transition-colors duration-300"
                style={{ backgroundColor: '#F5F5DC', color: '#1A3042' }}
              >
                Book Repair Now
              </Link>
              <a
                href="tel:+9779841398813"
                className="inline-flex items-center justify-center px-8 py-4 border-2 font-semibold rounded-lg transition-colors duration-300"
                style={{ borderColor: '#F5F5DC', color: '#F5F5DC' }}
              >
                Call +977 9841398813
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RepairEntry;
