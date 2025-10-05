import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Laptop,
  Smartphone,
  Monitor,
  Tablet,
  Watch,
  HardDrive,
  Cpu,
  Database,
  Wrench,
  Shield,
  Clock,
  CheckCircle,
  ArrowRight,
  Zap,
  Settings,
  FileText,
  RefreshCw
} from "lucide-react";

const RepairServices = () => {
  const ourServices = [
    {
      icon: Laptop,
      title: "MacBook Repair",
      description: "Professional MacBook repair services",
      link: "/repairs/macbook"
    },
    {
      icon: Smartphone,
      title: "iPhone Repair",
      description: "Expert iPhone repair and maintenance",
      link: "/repairs/iphone"
    },
    {
      icon: Monitor,
      title: "iMac Repair",
      description: "Complete iMac repair solutions",
      link: "/repairs/imac"
    },
    {
      icon: Tablet,
      title: "iPad Repair",
      description: "iPad screen and component repair",
      link: "/repairs/ipad"
    },
    {
      icon: Laptop,
      title: "Laptop Repair",
      description: "All laptop brands repair service",
      link: "/repairs/laptop"
    },
    {
      icon: Watch,
      title: "Apple Watch Repair",
      description: "Apple Watch screen and battery repair",
      link: "/repairs/watch"
    }
  ];

  const upgradeServices = [
    {
      icon: Cpu,
      title: "Ram",
      description: "RAM upgrade"
    },
    {
      icon: HardDrive,
      title: "SSD",
      description: "SSD upgrade"
    },
    {
      icon: Database,
      title: "Data recovery",
      description: "Data recovery"
    },
    {
      icon: Settings,
      title: "Window",
      description: "Window laptop repair"
    },
    {
      icon: FileText,
      title: "Software",
      description: "Software"
    }
  ];

  const macbookServices = [
    {
      category: "MacOS",
      services: [
        { title: "MacOS", description: "Operating system installation and updates" },
        { title: "Upgrade (RAM/SSD)", description: "Memory and storage upgrades" },
        { title: "Software", description: "Software installation and configuration" },
        { title: "Fan Cleaning", description: "Internal fan cleaning and maintenance" },
        { title: "Data Recovery", description: "Professional data recovery services" }
      ]
    },
    {
      category: "MacBook Repairs",
      services: [
        { title: "MacBook Motherboard Repair", description: "Logic board repair and replacement" },
        { title: "MacBook LCD Replacement", description: "Screen display replacement" },
        { title: "MacBook Battery Replacement", description: "Battery replacement service" },
        { title: "MacBook Keyboard Replacement", description: "Keyboard repair and replacement" },
        { title: "TouchBar LED Replacement", description: "TouchBar display repair" },
        { title: "MacBook Speaker Replacement", description: "Audio speaker replacement" },
        { title: "MacBook TrackPad Replacement", description: "Trackpad repair and replacement" },
        { title: "MacBook Water Damaged Repair", description: "Water damage restoration" }
      ]
    }
  ];

  const featureServices = [
    {
      icon: Wrench,
      title: "Free Diagnostic",
      description: "Free diagnostic to verify the faulty part with a fixed nett price."
    },
    {
      icon: RefreshCw,
      title: "Free Hardware Cleaning",
      description: "Free hardware clean up upon repair"
    },
    {
      icon: Shield,
      title: "Data Protected",
      description: "Recommend to create Guest account for testing the functions. We are compliance with PDPA as well."
    },
    {
      icon: Clock,
      title: "Motherboard Xpress Repair",
      description: "Water damaged badly or sudden shut down caused by motherboard, we can repair it within 24 hrs or less."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="text-white py-16" style={{ backgroundColor: '#0F766E' }}>
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Our Repair Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl"
            style={{ color: '#CCFBF1' }}
          >
            Professional Apple device repair services in Kathmandu
          </motion.p>
        </div>
      </section>

      {/* Our Service Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Our Service</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional repair services for all Apple devices
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {ourServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={service.link}
                  className="group block text-center"
                >
                  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 hover:-translate-y-2">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl text-white group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: '#0F766E' }}>
                      <service.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 group-hover:text-teal-500 transition-colors">
                      {service.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upgrade & Data Recovery Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Upgrade & Data Recovery</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Enhance your device performance and recover your valuable data
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-4xl mx-auto">
            {upgradeServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 hover:-translate-y-1">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl text-white" style={{ backgroundColor: '#0F766E' }}>
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-gray-600">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Unique Repair Service Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Unique Repair Service with us</h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <div>
                <div className="w-full h-64 bg-gray-200 rounded-lg mb-6 flex items-center justify-center">
                  <HardDrive className="w-16 h-16 text-gray-400" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">In-Built Flash Storage Memory Data Recovery service</h3>
                <p className="text-gray-600 leading-relaxed">
                  Have you ever rejected or informed to backup data before send in for repair? In most cases, we can just fix the motherboard without data lost within 3 days by our in house senior technician. However, if your macbook encounter water damaged badly, multi attempted to repair shops, multi faulty parts, we can save your data by our nano memory chip data recovery.
                </p>
                <button 
                  className="mt-6 px-6 py-3 text-white font-semibold rounded-lg transition-colors"
                  style={{ backgroundColor: '#0F766E' }}
                >
                  Learn More
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Repair Service Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Feature Repair Service</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive repair services with additional benefits
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {featureServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 hover:-translate-y-1 h-full">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl text-white" style={{ backgroundColor: '#0F766E' }}>
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 text-center">{service.title}</h3>
                  <p className="text-sm text-gray-600 text-center leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MacBook Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Comprehensive MacBook Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Complete MacBook repair and maintenance services
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            {macbookServices.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
                className="mb-12"
              >
                <h3 className="text-2xl font-bold mb-6 text-gray-800 text-center">{category.category}</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {category.services.map((service, serviceIndex) => (
                    <motion.div
                      key={serviceIndex}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: serviceIndex * 0.1 }}
                      className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow duration-300 border border-gray-200"
                    >
                      <h4 className="font-semibold text-gray-900 mb-2 text-sm">{service.title}</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">{service.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-white" style={{ backgroundColor: '#0F766E' }}>
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Your Device Fixed?
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: '#CCFBF1' }}>
              Book your repair appointment today and get your Apple device back to perfect working condition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/repairs"
                className="inline-flex items-center justify-center px-8 py-4 font-semibold rounded-lg transition-colors duration-300"
                style={{ backgroundColor: '#CCFBF1', color: '#0F766E' }}
              >
                <Wrench className="w-5 h-5 mr-2" />
                Book Repair Now
              </Link>
              <a
                href="tel:+9779841398813"
                className="inline-flex items-center justify-center px-8 py-4 border-2 font-semibold rounded-lg transition-colors duration-300"
                style={{ borderColor: '#CCFBF1', color: '#CCFBF1' }}
              >
                <ArrowRight className="w-5 h-5 mr-2" />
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

export default RepairServices;
