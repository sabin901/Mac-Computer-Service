import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const MacBookRepair = () => {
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

  const macbookModels = [
    // MacBook Pro M3 Series
    { name: "MacBook Pro 16\" M3 Max", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/pro-16-m3-max" },
    { name: "MacBook Pro 16\" M3 Pro", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/pro-16-m3-pro" },
    { name: "MacBook Pro 14\" M3 Max", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/pro-14-m3-max" },
    { name: "MacBook Pro 14\" M3 Pro", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/pro-14-m3-pro" },
    
    // MacBook Pro M2 Series
    { name: "MacBook Pro 16\" M2 Max", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/pro-16-m2-max" },
    { name: "MacBook Pro 16\" M2 Pro", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/pro-16-m2-pro" },
    { name: "MacBook Pro 14\" M2 Max", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/pro-14-m2-max" },
    { name: "MacBook Pro 14\" M2 Pro", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/pro-14-m2-pro" },
    
    // MacBook Air M Series
    { name: "MacBook Air 15\" M2", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/air-15-m2" },
    { name: "MacBook Air 13\" M2", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/air-13-m2" },
    { name: "MacBook Air 13\" M1", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/air-13-m1" },
    
    // Intel MacBook Pro
    { name: "MacBook Pro 16\" Intel", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/pro-16-intel" },
    { name: "MacBook Pro 13\" Intel", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/pro-13-intel" },
    
    // Intel MacBook Air
    { name: "MacBook Air 13\" Intel", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/air-13-intel" },
    
    // Older Models
    { name: "MacBook Pro 15\" (2019)", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/pro-15-2019" },
    { name: "MacBook Pro 13\" (2019)", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/pro-13-2019" },
    { name: "MacBook Air 13\" (2019)", image: "/images/herobar/macbook.jpg", link: "/repairs/macbook/air-13-2019" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Banner */}
      <section className="text-white py-16" style={{ backgroundColor: '#1A3042' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            MacBook Repair Service Kathmandu
          </h1>
          <p className="text-lg" style={{ color: '#F5F5DC' }}>
            Professional MacBook repairs with genuine parts and expert technicians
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
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Select MacBook Issue</h2>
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

      {/* MacBook Model Selection */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Select MacBook Model</h2>
            <p className="text-gray-600">Choose your specific MacBook model</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
            {macbookModels.map((model, index) => (
              <motion.div
                key={model.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.02 }}
              >
                <Link
                  to={model.link}
                  className="group block bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="p-4">
                    <div className="w-full h-24 mb-3 bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={model.image}
                        alt={model.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 text-center transition-colors" style={{ color: '#1A3042' }}>
                      {model.name}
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us for MacBook Repair in Kathmandu?</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: "🔧",
                title: "Expert MacBook Technicians",
                description: "Our certified technicians specialize in MacBook repairs with years of experience in handling both Intel and Apple Silicon models."
              },
              {
                icon: "🛡️",
                title: "Genuine Apple Parts",
                description: "We use only genuine Apple parts and premium quality components to ensure your MacBook works exactly as it did when new."
              },
              {
                icon: "⚡",
                title: "Fast & Reliable Service",
                description: "Most MacBook repairs completed within 2-4 hours. We provide free diagnostics and transparent pricing with warranty on all repairs."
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

      {/* Our MacBook Repair Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our MacBook Repair Services</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                service: "Screen Replacement",
                description: "Cracked or damaged screen? We replace MacBook screens with genuine parts and provide warranty.",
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
                description: "Component-level motherboard repair and replacement for all MacBook models.",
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
                <h3 className="text-lg font-semibold mb-3" style={{ color: '#1A3042' }}>{service.service}</h3>
                <p className="text-gray-600 mb-4 text-sm">{service.description}</p>
                <p className="font-bold" style={{ color: '#1A3042' }}>{service.price}</p>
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
                question: "How can I find my MacBook model number?",
                answer: "Click the Apple menu > About This Mac. Your model number is listed there. You can also check the bottom of your MacBook or the original packaging."
              },
              {
                question: "Do you repair both Intel and Apple Silicon MacBooks?",
                answer: "Yes, we repair both Intel and Apple Silicon (M1, M2, M3) MacBooks. Our technicians are trained on all MacBook models."
              },
              {
                question: "What parts do you use for repairs?",
                answer: "We use only genuine Apple parts and premium quality components. All parts come with warranty and are sourced from authorized suppliers."
              },
              {
                question: "How long does MacBook repair take?",
                answer: "Most MacBook repairs are completed within 2-4 hours. Complex repairs like motherboard issues may take 1-2 days. We'll provide an accurate timeline after diagnosis."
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
                <h3 className="text-lg font-semibold mb-3" style={{ color: '#1A3042' }}>{faq.question}</h3>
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

export default MacBookRepair;
