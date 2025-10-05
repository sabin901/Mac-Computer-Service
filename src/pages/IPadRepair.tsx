import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const IPadRepair = () => {
  const [selectedIssue, setSelectedIssue] = useState("");

  const repairIssues = [
    { id: "screen", name: "Screen/LCD Replacement", icon: "📱" },
    { id: "battery", name: "Battery Replacement", icon: "🔋" },
    { id: "camera", name: "Camera Replacement", icon: "📷" },
    { id: "housing", name: "Housing/Frame Repair", icon: "🛡️" },
    { id: "motherboard", name: "Motherboard Repair", icon: "🔧" },
    { id: "charging", name: "Charging Port Repair", icon: "⚡" },
    { id: "speaker", name: "Speaker/Microphone", icon: "🔊" },
    { id: "water", name: "Water Damage Repair", icon: "💧" }
  ];

  const ipadModels = [
    // iPad Pro Series
    { name: "iPad Pro 12.9\" (6th Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/pro-12-9-6th" },
    { name: "iPad Pro 12.9\" (5th Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/pro-12-9-5th" },
    { name: "iPad Pro 11\" (4th Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/pro-11-4th" },
    { name: "iPad Pro 11\" (3rd Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/pro-11-3rd" },
    
    // iPad Air Series
    { name: "iPad Air (5th Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/air-5th" },
    { name: "iPad Air (4th Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/air-4th" },
    { name: "iPad Air (3rd Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/air-3rd" },
    
    // iPad Series
    { name: "iPad (10th Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/10th" },
    { name: "iPad (9th Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/9th" },
    { name: "iPad (8th Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/8th" },
    
    // iPad mini Series
    { name: "iPad mini (6th Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/mini-6th" },
    { name: "iPad mini (5th Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/mini-5th" },
    
    // Older Models
    { name: "iPad Pro 12.9\" (4th Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/pro-12-9-4th" },
    { name: "iPad Pro 12.9\" (3rd Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/pro-12-9-3rd" },
    { name: "iPad Pro 11\" (2nd Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/pro-11-2nd" },
    { name: "iPad Pro 11\" (1st Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/pro-11-1st" },
    { name: "iPad Air 2", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/air-2" },
    { name: "iPad Air (1st Gen)", image: "/images/herobar/ipad.jpg", link: "/repairs/ipad/air-1st" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Banner */}
      <section className="text-white py-16" style={{ backgroundColor: '#1A3042' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            iPad Repair Service Kathmandu
          </h1>
          <p className="text-lg" style={{ color: '#F5F5DC' }}>
            Professional iPad repairs with genuine parts and expert technicians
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
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Select iPad Issue</h2>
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

      {/* iPad Model Selection */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Select iPad Model</h2>
            <p className="text-gray-600">Choose your specific iPad model</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
            {ipadModels.map((model, index) => (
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us for iPad Repair in Kathmandu?</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: "🔧",
                title: "Expert iPad Technicians",
                description: "Our certified technicians specialize in iPad repairs with years of experience in handling all iPad models from iPad Air to iPad Pro."
              },
              {
                icon: "🛡️",
                title: "Genuine Apple Parts",
                description: "We use only genuine Apple parts and premium quality components to ensure your iPad works exactly as it did when new."
              },
              {
                icon: "⚡",
                title: "Fast & Reliable Service",
                description: "Most iPad repairs completed within 2-4 hours. We provide free diagnostics and transparent pricing with warranty on all repairs."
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

      {/* Our iPad Repair Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our iPad Repair Services</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                service: "Screen Replacement",
                description: "Cracked screen? We replace iPad screens with genuine parts and provide warranty.",
                price: "Call for price"
              },
              {
                service: "Battery Replacement",
                description: "Slow charging or battery drain? Get a new battery installed with calibration.",
                price: "Call for price"
              },
              {
                service: "Camera Repair",
                description: "Blurry photos or camera not working? We fix all camera-related issues.",
                price: "Call for price"
              },
              {
                service: "Water Damage",
                description: "Water damage repair with component-level diagnostics and replacement.",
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
                question: "How can I find my iPad model number?",
                answer: "Go to Settings > General > About. Your model number is listed there. You can also check the back of your iPad or the original packaging."
              },
              {
                question: "Do you provide a diagnostic?",
                answer: "Yes, we provide free diagnostic service to identify the exact issue with your iPad before any repair work begins."
              },
              {
                question: "What parts do you use for repairs?",
                answer: "We use only genuine Apple parts and premium quality components. All parts come with warranty and are sourced from authorized suppliers."
              },
              {
                question: "How long does iPad repair take?",
                answer: "Most iPad repairs are completed within 2-4 hours. Complex repairs like motherboard issues may take 1-2 days. We'll provide an accurate timeline after diagnosis."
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

export default IPadRepair;
