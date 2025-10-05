import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const IPhoneRepair = () => {
  const [selectedIssue, setSelectedIssue] = useState("");

  const repairIssues = [
    { id: "screen", name: "Screen/LCD Replacement", icon: "📱" },
    { id: "battery", name: "Battery Replacement", icon: "🔋" },
    { id: "camera", name: "Camera Replacement", icon: "📷" },
    { id: "housing", name: "Rear Glass Cover/Housing", icon: "🛡️" },
    { id: "motherboard", name: "Motherboard Repair", icon: "🔧" },
    { id: "charging", name: "Charging Port Repair", icon: "⚡" },
    { id: "speaker", name: "Speaker/Microphone", icon: "🔊" },
    { id: "water", name: "Water Damage Repair", icon: "💧" }
  ];

  const iphoneModels = [
    // iPhone 16 Series
    { name: "iPhone 16 Pro Max", image: "/images/herobar/iPhone 16 Pro Max.jpg", link: "/repairs/iphone/16-pro-max" },
    { name: "iPhone 16 Pro", image: "/images/herobar/iPhone 16 Pro .jpg", link: "/repairs/iphone/16-pro" },
    { name: "iPhone 16 Plus", image: "/images/herobar/iPhone 16 Pro .jpg", link: "/repairs/iphone/16-plus" },
    { name: "iPhone 16", image: "/images/herobar/iPhone 16 Pro .jpg", link: "/repairs/iphone/16" },
    
    // iPhone 15 Series
    { name: "iPhone 15 Pro Max", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/15-pro-max" },
    { name: "iPhone 15 Pro", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/15-pro" },
    { name: "iPhone 15 Plus", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/15-plus" },
    { name: "iPhone 15", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/15" },
    
    // iPhone 14 Series
    { name: "iPhone 14 Pro Max", image: "/images/herobar/iphone 14 pro max.jpg", link: "/repairs/iphone/14-pro-max" },
    { name: "iPhone 14 Pro", image: "/images/herobar/iphone 14 pro max.jpg", link: "/repairs/iphone/14-pro" },
    { name: "iPhone 14 Plus", image: "/images/herobar/iphone 14 pro max.jpg", link: "/repairs/iphone/14-plus" },
    { name: "iPhone 14", image: "/images/herobar/iphone 14 pro max.jpg", link: "/repairs/iphone/14" },
    
    // iPhone 13 Series
    { name: "iPhone 13 Pro Max", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/13-pro-max" },
    { name: "iPhone 13 Pro", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/13-pro" },
    { name: "iPhone 13", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/13" },
    { name: "iPhone 13 mini", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/13-mini" },
    
    // iPhone 12 Series
    { name: "iPhone 12 Pro Max", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/12-pro-max" },
    { name: "iPhone 12 Pro", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/12-pro" },
    { name: "iPhone 12", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/12" },
    { name: "iPhone 12 mini", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/12-mini" },
    
    // iPhone 11 Series
    { name: "iPhone 11 Pro Max", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/11-pro-max" },
    { name: "iPhone 11 Pro", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/11-pro" },
    { name: "iPhone 11", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/11" },
    
    // iPhone X Series
    { name: "iPhone XS Max", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/xs-max" },
    { name: "iPhone XS", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/xs" },
    { name: "iPhone XR", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/xr" },
    { name: "iPhone X", image: "/images/herobar/iPhone 17 Pro.jpg", link: "/repairs/iphone/x" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Banner */}
      <section className="text-white py-16" style={{ backgroundColor: '#1A3042' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            iPhone Repair Service Kathmandu
          </h1>
          <p className="text-lg" style={{ color: '#F5F5DC' }}>
            Professional iPhone repairs with genuine parts and expert technicians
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

      {/* iPhone Model Selection */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Select Phone Model</h2>
            <p className="text-gray-600">Choose your specific iPhone model</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
            {iphoneModels.map((model, index) => (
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us for iPhone Repair in Kathmandu?</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: "🔧",
                title: "Expert iPhone Technicians",
                description: "Our certified technicians specialize in iPhone repairs with years of experience in handling all iPhone models from iPhone 5 to iPhone 16 Pro Max."
              },
              {
                icon: "🛡️",
                title: "Genuine Apple Parts",
                description: "We use only genuine Apple parts and premium quality components to ensure your iPhone works exactly as it did when new."
              },
              {
                icon: "⚡",
                title: "Fast & Reliable Service",
                description: "Most iPhone repairs completed within 2-4 hours. We provide free diagnostics and transparent pricing with warranty on all repairs."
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

      {/* Our iPhone Repair Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our iPhone Repair Services</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                service: "Screen Replacement",
                description: "Cracked screen? We replace iPhone screens with genuine parts and provide warranty.",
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
                question: "How can I find my iPhone model number?",
                answer: "Go to Settings > General > About. Your model number is listed there. You can also check the back of your iPhone or the original packaging."
              },
              {
                question: "Do you provide a diagnostic?",
                answer: "Yes, we provide free diagnostic service to identify the exact issue with your iPhone before any repair work begins."
              },
              {
                question: "What parts do you use for repairs?",
                answer: "We use only genuine Apple parts and premium quality components. All parts come with warranty and are sourced from authorized suppliers."
              },
              {
                question: "How long does iPhone repair take?",
                answer: "Most iPhone repairs are completed within 2-4 hours. Complex repairs like motherboard issues may take 1-2 days. We'll provide an accurate timeline after diagnosis."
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

export default IPhoneRepair;
