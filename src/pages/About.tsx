import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-repair-lab.jpg";
import { Shield, Award, Clock, Users, MapPin, Phone, Star, CheckCircle, Wrench, Zap, Heart, Target, TrendingUp, Globe } from "lucide-react";
import { motion } from "framer-motion";

const About = () => {
  const stats = [
    { label: "Devices Repaired", value: "10,000+", icon: Wrench },
    { label: "Years Experience", value: "8+", icon: Award },
    { label: "Average Rating", value: "4.8/5", icon: Star },
    { label: "Same-Day Repairs", value: "85%", icon: Zap },
  ];

  const certifications = [
    "Authorized Service Provider Training",
    "Advanced Microsoldering Certification",
    "Data Recovery Specialist",
    "Apple Certified Technician Program",
    "ESD & Safety Compliance",
  ];

  const team = [
    {
      name: "Sudin Raut",
      role: "CEO, Founder & Owner",
      description: "Visionary leader with extensive experience in technology and business development. Founded Mac Computer Service to provide Nepal with world-class Apple device repair services.",
    },
    {
      name: "Indra Silwal",
      role: "Chief Marketing Officer",
      description: "Strategic marketing expert responsible for brand development, customer acquisition, and market expansion across Nepal.",
    },
    {
      name: "Sabin Raut",
      role: "Chief Operations Officer",
      description: "Operations specialist ensuring smooth service delivery, quality control, and efficient management of repair processes and customer satisfaction.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#1e3a5f] via-[#2c5282] to-[#1e3a5f] py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-repair-lab.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f]/90 via-[#2c5282]/80 to-[#1e3a5f]/90"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-[#f5e6d3] leading-tight"
            >
              About Mac Computer Service
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-[#f5e6d3]/90 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              Kathmandu's trusted Apple device specialists since 2016. 
              <span className="block mt-2 text-lg text-[#f5e6d3]/80">
                Excellence in every repair, trust in every service.
              </span>
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              
            </motion.div>
          </motion.div>
        </div>
      </section>

     

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto"
          >
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] bg-clip-text text-transparent"
                >
                  Our Story
                </motion.h2>
                <div className="w-20 h-1 bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] rounded-full"></div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-6 text-gray-700 leading-relaxed"
              >
                <p className="text-lg md:text-xl">
                Founded in 2016, Mac Computer Service began with a simple mission: to provide Kathmandu with 
                  <span className="font-semibold text-[#1e3a5f]"> authorized-grade Apple device repairs</span> at fair prices.
              </p>
                <p className="text-base md:text-lg">
                  What started as a small workshop has grown into <span className="font-semibold text-[#1e3a5f]">Nepal's most trusted Apple service center</span>. 
                We've helped over 10,000 customers recover data, fix devices, and extend the life of their 
                valuable technology.
              </p>
                <p className="text-base md:text-lg">
                Our team of certified technicians uses genuine parts, industry-standard tools, and proven 
                repair techniques. From simple screen replacements to complex board-level repairs, we handle 
                every device with the care it deserves.
              </p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-wrap gap-3 pt-4"
              >
                {["Genuine Parts", "Warranty Included", "Free Diagnostics"].map((tag, index) => (
                  <motion.div 
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="px-6 py-3 bg-gradient-to-r from-[#1e3a5f]/10 to-[#2c5282]/10 rounded-full text-sm font-semibold text-[#1e3a5f] border border-[#1e3a5f]/20 hover:shadow-md transition-all duration-300"
                  >
                    {tag}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={heroImage}
                alt="Mac Computer Service repair lab"
                  className="w-full h-[500px] object-cover transition-transform duration-700 hover:scale-105"
              />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/20 to-transparent"></div>
            </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-[#1e3a5f] to-[#2c5282] rounded-full flex items-center justify-center shadow-xl">
                <Award className="h-12 w-12 text-[#f5e6d3]" />
          </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-7xl mx-auto"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] bg-clip-text text-transparent">
                Meet Our Team
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Experienced professionals dedicated to exceptional service and customer satisfaction
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] rounded-full mx-auto mt-6"></div>
            </motion.div>
            
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <Card className="text-center bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden h-full">
                    <CardContent className="p-8 space-y-6 relative">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#1e3a5f] to-[#2c5282]"></div>
                      
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                        className="w-24 h-24 bg-gradient-to-br from-[#1e3a5f] to-[#2c5282] rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl transition-all duration-300"
                      >
                        <span className="text-2xl font-bold text-[#f5e6d3]">
                          {member.name.split(" ").map(n => n[0]).join("")}
                        </span>
                      </motion.div>
                      
                      <div className="space-y-3">
                        <h3 className="font-bold text-xl text-[#1e3a5f] group-hover:text-[#2c5282] transition-colors duration-300">
                          {member.name}
                        </h3>
                        <div className="px-4 py-2 bg-gradient-to-r from-[#1e3a5f]/10 to-[#2c5282]/10 rounded-full inline-block">
                          <p className="text-sm font-semibold text-[#1e3a5f]">{member.role}</p>
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed pt-2">
                          {member.description}
              </p>
            </div>
                      
                      <div className="flex justify-center space-x-2 pt-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                        ))}
                    </div>
                  </CardContent>
                </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] bg-clip-text text-transparent">
                Certifications & Training
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Our technicians maintain industry-leading certifications and ongoing training to ensure the highest quality service
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] rounded-full mx-auto mt-6"></div>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group"
                >
                  <Card className="bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden h-full">
                    <CardContent className="p-6 flex items-center space-x-4">
                      <motion.div 
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-14 h-14 bg-gradient-to-br from-[#1e3a5f] to-[#2c5282] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl transition-all duration-300"
                      >
                        <Award className="h-7 w-7 text-[#f5e6d3]" />
                      </motion.div>
                      <div className="flex-1">
                        <span className="font-semibold text-[#1e3a5f] text-sm md:text-base leading-relaxed">
                          {cert}
                      </span>
                    </div>
                  </CardContent>
                </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
          </div>
      </section>

     
      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-white via-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center space-y-4 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#1e3a5f] to-[#2c5282] rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <stat.icon className="h-8 w-8 text-[#f5e6d3]" />
                </div>
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="relative bg-gradient-to-br from-[#1e3a5f] via-[#2c5282] to-[#1e3a5f] py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-repair-lab.jpg')] bg-cover bg-center opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto text-center space-y-8"
          >
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold text-[#f5e6d3] mb-4"
            >
              Visit Our Service Center
            </motion.h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            >
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-[#f5e6d3]/10 backdrop-blur-sm rounded-2xl p-6 border border-[#f5e6d3]/20"
              >
                <MapPin className="h-8 w-8 text-[#f5e6d3] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#f5e6d3] mb-2">Location</h3>
                <p className="text-[#f5e6d3]/90">Putalisadak, Kathmandu, Nepal</p>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-[#f5e6d3]/10 backdrop-blur-sm rounded-2xl p-6 border border-[#f5e6d3]/20"
              >
                <Phone className="h-8 w-8 text-[#f5e6d3] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#f5e6d3] mb-2">Phone</h3>
                <a href="tel:+9779841398813" className="text-[#f5e6d3] hover:text-white transition-colors duration-300 font-semibold text-lg">
                  +977 9841398813
                </a>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-[#f5e6d3]/10 backdrop-blur-sm rounded-2xl p-6 border border-[#f5e6d3]/20"
              >
                <Clock className="h-8 w-8 text-[#f5e6d3] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#f5e6d3] mb-2">Hours</h3>
                <p className="text-[#f5e6d3]/90 text-sm">Sun-Fri: 10:00 AM - 7:00 PM</p>
                <p className="text-[#f5e6d3]/90 text-sm">Saturday: Closed</p>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="pt-8"
            >
              <p className="text-[#f5e6d3]/90 text-lg max-w-2xl mx-auto leading-relaxed">
                Easy parking available. Public transport accessible. 5 minutes from City Center.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      

      

      <Footer />
    </div>
  );
};

export default About;
