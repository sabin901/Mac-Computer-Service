import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AppleWatchRepair = () => {
  const [selectedIssue, setSelectedIssue] = useState("");

  const repairIssues = [
    { id: "screen", name: "Screen Replacement", icon: "⌚" },
    { id: "battery", name: "Battery Replacement", icon: "🔋" },
    { id: "crown", name: "Digital Crown Repair", icon: "👑" },
    { id: "band", name: "Band Replacement", icon: "🔗" },
    { id: "speaker", name: "Speaker Repair", icon: "🔊" },
    { id: "water", name: "Water Damage Repair", icon: "💧" },
    { id: "charging", name: "Charging Issues", icon: "⚡" },
    { id: "sensor", name: "Sensor Repair", icon: "📡" }
  ];

  const watchModels = [
    // Apple Watch Series 9
    { name: "Apple Watch Series 9", image: "/images/herobar/watch.jpg", link: "/repairs/watch/series-9" },
    
    // Apple Watch Series 8
    { name: "Apple Watch Series 8", image: "/images/herobar/watch.jpg", link: "/repairs/watch/series-8" },
    
    // Apple Watch SE
    { name: "Apple Watch SE (2nd Gen)", image: "/images/herobar/watch.jpg", link: "/repairs/watch/se-2nd" },
    { name: "Apple Watch SE (1st Gen)", image: "/images/herobar/watch.jpg", link: "/repairs/watch/se-1st" },
    
    // Apple Watch Series 7
    { name: "Apple Watch Series 7", image: "/images/herobar/watch.jpg", link: "/repairs/watch/series-7" },
    
    // Apple Watch Series 6
    { name: "Apple Watch Series 6", image: "/images/herobar/watch.jpg", link: "/repairs/watch/series-6" },
    
    // Apple Watch Series 5
    { name: "Apple Watch Series 5", image: "/images/herobar/watch.jpg", link: "/repairs/watch/series-5" },
    
    // Apple Watch Series 4
    { name: "Apple Watch Series 4", image: "/images/herobar/watch.jpg", link: "/repairs/watch/series-4" },
    
    // Apple Watch Series 3
    { name: "Apple Watch Series 3", image: "/images/herobar/watch.jpg", link: "/repairs/watch/series-3" },
    
    // Apple Watch Series 2
    { name: "Apple Watch Series 2", image: "/images/herobar/watch.jpg", link: "/repairs/watch/series-2" },
    
    // Apple Watch Series 1
    { name: "Apple Watch Series 1", image: "/images/herobar/watch.jpg", link: "/repairs/watch/series-1" },
    
    // Apple Watch (1st Gen)
    { name: "Apple Watch (1st Gen)", image: "/images/herobar/watch.jpg", link: "/repairs/watch/1st-gen" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Banner */}
      <section className="text-white py-16" style={{ backgroundColor: '#1A3042' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Apple Watch Repair Service Kathmandu
          </h1>
          <p className="text-lg" style={{ color: '#F5F5DC' }}>
            Professional Apple Watch repairs with genuine parts and expert technicians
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
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Select Apple Watch Issue</h2>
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

      {/* Apple Watch Model Selection */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Select Apple Watch Model</h2>
            <p className="text-gray-600">Choose your specific Apple Watch model</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
            {watchModels.map((model, index) => (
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
                    <h3 className="text-sm font-medium text-gray-900 text-center group-hover:text-[#1e3a5f] transition-colors">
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us for Apple Watch Repair in Kathmandu?</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: "🔧",
                title: "Expert Apple Watch Technicians",
                description: "Our certified technicians specialize in Apple Watch repairs with years of experience in handling all Apple Watch models from Series 1 to Series 9."
              },
              {
                icon: "🛡️",
                title: "Genuine Apple Parts",
                description: "We use only genuine Apple parts and premium quality components to ensure your Apple Watch works exactly as it did when new."
              },
              {
                icon: "⚡",
                title: "Fast & Reliable Service",
                description: "Most Apple Watch repairs completed within 1-2 hours. We provide free diagnostics and transparent pricing with warranty on all repairs."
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

      {/* Our Apple Watch Repair Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Apple Watch Repair Services</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                service: "Screen Replacement",
                description: "Cracked or damaged screen? We replace Apple Watch screens with genuine parts and provide warranty.",
                price: "Call for price"
              },
              {
                service: "Battery Replacement",
                description: "Poor battery life or charging issues? Get a new battery installed with calibration.",
                price: "Call for price"
              },
              {
                service: "Digital Crown Repair",
                description: "Sticky or unresponsive Digital Crown? We fix all crown-related issues.",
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
                question: "How can I find my Apple Watch model?",
                answer: "Open the Watch app on your iPhone, go to General > About. Your model number is listed there. You can also check the back of your Apple Watch."
              },
              {
                question: "Do you repair all Apple Watch models?",
                answer: "Yes, we repair all Apple Watch models from the original Apple Watch to the latest Series 9. Our technicians are trained on all models."
              },
              {
                question: "What parts do you use for repairs?",
                answer: "We use only genuine Apple parts and premium quality components. All parts come with warranty and are sourced from authorized suppliers."
              },
              {
                question: "How long does Apple Watch repair take?",
                answer: "Most Apple Watch repairs are completed within 1-2 hours. Complex repairs like water damage may take 2-3 days. We'll provide an accurate timeline after diagnosis."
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

export default AppleWatchRepair;
