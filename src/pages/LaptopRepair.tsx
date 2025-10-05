import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LaptopRepair = () => {
  const [selectedIssue, setSelectedIssue] = useState("");

  const repairIssues = [
    { id: "screen", name: "Screen/LCD Replacement", icon: "💻" },
    { id: "battery", name: "Battery Replacement", icon: "🔋" },
    { id: "keyboard", name: "Keyboard Repair", icon: "⌨️" },
    { id: "trackpad", name: "Trackpad Repair", icon: "🖱️" },
    { id: "motherboard", name: "Motherboard Repair", icon: "🔧" },
    { id: "charging", name: "Charging Port Repair", icon: "⚡" },
    { id: "speaker", name: "Speaker Repair", icon: "🔊" },
    { id: "water", name: "Water Damage Repair", icon: "💧" }
  ];

  const laptopBrands = [
    // Dell
    { name: "Dell Laptops", image: "/images/herobar/laptop.jpg", link: "/repairs/laptop/dell" },
    
    // HP
    { name: "HP Laptops", image: "/images/herobar/laptop.jpg", link: "/repairs/laptop/hp" },
    
    // Lenovo
    { name: "Lenovo Laptops", image: "/images/herobar/laptop.jpg", link: "/repairs/laptop/lenovo" },
    
    // Asus
    { name: "ASUS Laptops", image: "/images/herobar/laptop.jpg", link: "/repairs/laptop/asus" },
    
    // Acer
    { name: "Acer Laptops", image: "/images/herobar/laptop.jpg", link: "/repairs/laptop/acer" },
    
    // MSI
    { name: "MSI Laptops", image: "/images/herobar/laptop.jpg", link: "/repairs/laptop/msi" },
    
    // Razer
    { name: "Razer Laptops", image: "/images/herobar/laptop.jpg", link: "/repairs/laptop/razer" },
    
    // Samsung
    { name: "Samsung Laptops", image: "/images/herobar/laptop.jpg", link: "/repairs/laptop/samsung" },
    
    // Microsoft Surface
    { name: "Microsoft Surface", image: "/images/herobar/laptop.jpg", link: "/repairs/laptop/surface" },
    
    // Gaming Laptops
    { name: "Gaming Laptops", image: "/images/herobar/laptop.jpg", link: "/repairs/laptop/gaming" },
    
    // Business Laptops
    { name: "Business Laptops", image: "/images/herobar/laptop.jpg", link: "/repairs/laptop/business" },
    
    // Other Brands
    { name: "Other Brands", image: "/images/herobar/laptop.jpg", link: "/repairs/laptop/other" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Banner */}
      <section className="text-white py-16" style={{ backgroundColor: '#1A3042' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Laptop Repair Service Kathmandu
          </h1>
          <p className="text-lg" style={{ color: '#F5F5DC' }}>
            Professional laptop repairs for all brands with genuine parts and expert technicians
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
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Select Laptop Issue</h2>
            <p className="text-gray-600">Choose the type of repair you need</p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto mb-12">
            {repairIssues.map((issue, index) => (
              <motion.button
                key={issue.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onClick={() => setSelectedIssue(issue.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedIssue === issue.id
                    ? 'text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-teal-50 hover:text-teal-600'
                }`}
                style={selectedIssue === issue.id ? { backgroundColor: '#0F766E' } : {}}
              >
                <span className="mr-2">{issue.icon}</span>
                {issue.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Laptop Brand Selection */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Select Laptop Brand</h2>
            <p className="text-gray-600">Choose your laptop brand or category</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
            {laptopBrands.map((brand, index) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.02 }}
              >
                <Link
                  to={brand.link}
                  className="group block bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="p-4">
                    <div className="w-full h-24 mb-3 bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={brand.image}
                        alt={brand.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 text-center group-hover:text-[#1e3a5f] transition-colors">
                      {brand.name}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us for Laptop Repair in Kathmandu?</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: "🔧",
                title: "Expert Laptop Technicians",
                description: "Our certified technicians specialize in laptop repairs with years of experience in handling all major laptop brands and models."
              },
              {
                icon: "🛡️",
                title: "Genuine Parts & Components",
                description: "We use only genuine parts and premium quality components to ensure your laptop works exactly as it did when new."
              },
              {
                icon: "⚡",
                title: "Fast & Reliable Service",
                description: "Most laptop repairs completed within 2-4 hours. We provide free diagnostics and transparent pricing with warranty on all repairs."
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
                <div className="w-16 h-16 mx-auto mb-4 bg-[#1e3a5f] rounded-full flex items-center justify-center text-2xl text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Laptop Repair Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Laptop Repair Services</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                service: "Screen Replacement",
                description: "Cracked or damaged screen? We replace laptop screens with genuine parts and provide warranty.",
                price: "Call for price"
              },
              {
                service: "Battery Replacement",
                description: "Poor battery life or charging issues? Get a new battery installed with calibration.",
                price: "Call for price"
              },
              {
                service: "Keyboard Repair",
                description: "Sticky keys or keyboard not working? We fix all keyboard-related issues.",
                price: "Call for price"
              },
              {
                service: "Motherboard Repair",
                description: "Component-level motherboard repair and replacement for all laptop models.",
                price: "Call for price"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="text-lg font-semibold mb-3 text-[#1e3a5f]">{service.service}</h3>
                <p className="text-gray-600 mb-4 text-sm">{service.description}</p>
                <p className="text-[#1e3a5f] font-bold">{service.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                question: "How can I find my laptop model number?",
                answer: "Check the bottom of your laptop for a sticker with the model number. You can also find it in System Information (Windows) or About This Mac (Mac)."
              },
              {
                question: "Do you repair all laptop brands?",
                answer: "Yes, we repair all major laptop brands including Dell, HP, Lenovo, ASUS, Acer, MSI, Razer, Samsung, and Microsoft Surface."
              },
              {
                question: "What parts do you use for repairs?",
                answer: "We use only genuine parts and premium quality components. All parts come with warranty and are sourced from authorized suppliers."
              },
              {
                question: "How long does laptop repair take?",
                answer: "Most laptop repairs are completed within 2-4 hours. Complex repairs like motherboard issues may take 1-2 days. We'll provide an accurate timeline after diagnosis."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 rounded-lg p-6"
              >
                <h3 className="text-lg font-semibold mb-3 text-[#1e3a5f]">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LaptopRepair;
