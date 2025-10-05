import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
  Building2,
  GraduationCap,
  RefreshCw,
  ShoppingCart,
  Users,
  Shield,
  Clock,
  Award,
  Phone,
  Mail,
  MapPin,
  Calendar,
  CheckCircle,
  Star,
  ArrowRight,
  DollarSign,
  Laptop,
  Smartphone,
  Tablet,
  Monitor,
  HardDrive,
  Settings,
  Wrench,
  Zap,
  BookOpen,
  TrendingUp,
  Target,
  Headphones
} from "lucide-react";

const Services = () => {
  const businessServices = [
    {
      icon: Building2,
      title: "Onsite Business Repairs",
      description: "Professional repair services at your location",
      features: [
        "Priority Appointments", "Cost Savings", "Account Manager", "Free Diagnostic",
        "Onsite Diagnostic & Report", "Part Replacements", "Upgrading Services",
        "IT Assets Disposition", "Corporate Device Management", "Employee Training",
        "Remote Support", "Maintenance Contracts", "Bulk Purchasing Assistance"
      ]
    },
    {
      icon: Users,
      title: "Business Account Setup",
      description: "Free business account with dedicated support",
      features: [
        "No Obligation Setup", "Dedicated Account Manager", "Priority Support",
        "Volume Discounts", "Customized Plans", "Invoicing Options",
        "24/7 Emergency Line", "Multi-Device Support", "Apple Business Manager Integration"
      ]
    }
  ];

  const schoolServices = [
    {
      icon: GraduationCap,
      title: "Student Discounts",
      description: "Special pricing for students with valid ID",
      features: [
        "iPhone Repair Discounts", "MacBook Repair Discounts", "All Service Discounts",
        "Screen Repair", "Battery Replacement", "Logic Board Repair", "Maintenance Services"
      ]
    },
    {
      icon: BookOpen,
      title: "Educational Support",
      description: "Tailored services for educational institutions",
      features: [
        "Bulk Device Management", "Student Device Support", "Educational Pricing",
        "Training Programs", "Technical Support", "Device Deployment"
      ]
    }
  ];

  const tradeInServices = [
    {
      icon: RefreshCw,
      title: "Sell Your Device",
      description: "Get cash for your old Apple devices",
      features: [
        "New, Used, Broken Devices", "MacBook Trade-in", "iPhone Trade-in",
        "iPad Trade-in", "iMac Trade-in", "Instant Valuation", "Cash Payment"
      ]
    },
    {
      icon: ShoppingCart,
      title: "Buy Preowned",
      description: "Quality preowned Apple devices",
      features: [
        "Certified Preowned", "Warranty Included", "Quality Tested",
        "All Models Available", "Competitive Pricing", "Trade-in Credit"
      ]
    }
  ];

  const dataRecoveryServices = [
    {
      icon: HardDrive,
      title: "Data Recovery",
      description: "Professional data recovery services",
      features: [
        "MacBook Flash Storage", "Hard Disk Recovery", "RAID/Servers/NAS",
        "SSD/SD Card/USB", "Mobile Flash Memory", "Logical Failures",
        "Physical Failures", "Water Damage Recovery", "3-Day Standard Recovery",
        "Nano Chip Recovery"
      ]
    }
  ];

  const upgradeServices = [
    {
      icon: Zap,
      title: "Memory & Storage Upgrades",
      description: "Boost your device performance",
      features: [
        "RAM Upgrades (DDR3/DDR4)", "SSD Upgrades", "Hard Disk Upgrades",
        "macOS Installation", "Data Migration", "Performance Optimization"
      ]
    }
  ];

  const businessClients = [
    "Grab", "LeadIQ", "Great Eastern", "Havas", "IFS", "SMEs", "Corporations", "Educational Institutions"
  ];

  const supportedDevices = [
    { name: "MacBook", icon: Laptop, models: "All MacBook Pro, Air, Retina models" },
    { name: "iPhone", icon: Smartphone, models: "iPhone 4s to iPhone 16 series" },
    { name: "iPad", icon: Tablet, models: "iPad 2 to iPad Pro 12.9 Gen 6" },
    { name: "iMac", icon: Monitor, models: "iMac 2011-2024 models" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1e3a5f] via-[#2c5282] to-[#1e3a5f] py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Comprehensive Business Services
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-[#f5e6d3]/90 max-w-3xl mx-auto">
              Professional Apple device services for businesses, schools, and individuals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-[#f5e6d3] text-[#1e3a5f] hover:bg-white transition-colors">
                <Link to="/contact">
                  <Building2 className="w-5 h-5 mr-2" />
                  Setup Business Account
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-[#f5e6d3] text-[#f5e6d3] hover:bg-[#f5e6d3] hover:text-[#1e3a5f]">
                <Phone className="w-5 h-5 mr-2" />
                +977 9841398813
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Tabs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive Apple device services for all your needs
            </p>
          </motion.div>

          <Tabs defaultValue="business" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-8">
              <TabsTrigger value="business" className="flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                For Business
              </TabsTrigger>
              <TabsTrigger value="school" className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                For School
              </TabsTrigger>
              <TabsTrigger value="tradein" className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4" />
                Trade-in
              </TabsTrigger>
              <TabsTrigger value="recovery" className="flex items-center gap-2">
                <HardDrive className="w-4 h-4" />
                Data Recovery
              </TabsTrigger>
              <TabsTrigger value="upgrade" className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Upgrades
              </TabsTrigger>
            </TabsList>

            {/* Business Services */}
            <TabsContent value="business">
              <div className="grid lg:grid-cols-2 gap-8">
                {businessServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="h-full">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <service.icon className="w-6 h-6 text-[#1e3a5f]" />
                          {service.title}
                        </CardTitle>
                        <p className="text-gray-600">{service.description}</p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {service.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                        <Button className="w-full mt-6" asChild>
                          <Link to="/contact">
                            Get Started
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Business Clients */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-12"
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-center">Trusted by Leading Organizations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {businessClients.map((client, index) => (
                        <Badge key={index} variant="outline" className="p-3 text-center">
                          {client}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            {/* School Services */}
            <TabsContent value="school">
              <div className="grid lg:grid-cols-2 gap-8">
                {schoolServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="h-full">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <service.icon className="w-6 h-6 text-[#1e3a5f]" />
                          {service.title}
                        </CardTitle>
                        <p className="text-gray-600">{service.description}</p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {service.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                        <Button className="w-full mt-6" asChild>
                          <Link to="/contact">
                            Apply for Student Discount
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* Trade-in Services */}
            <TabsContent value="tradein">
              <div className="grid lg:grid-cols-2 gap-8">
                {tradeInServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="h-full">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <service.icon className="w-6 h-6 text-[#1e3a5f]" />
                          {service.title}
                        </CardTitle>
                        <p className="text-gray-600">{service.description}</p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {service.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                        <Button className="w-full mt-6" asChild>
                          <Link to="/shop">
                            {service.title.includes("Sell") ? "Sell Your Device" : "Browse Preowned"}
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* Data Recovery Services */}
            <TabsContent value="recovery">
              <div className="grid lg:grid-cols-2 gap-8">
                {dataRecoveryServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="h-full">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <service.icon className="w-6 h-6 text-[#1e3a5f]" />
                          {service.title}
                        </CardTitle>
                        <p className="text-gray-600">{service.description}</p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {service.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                        <Button className="w-full mt-6" asChild>
                          <Link to="/contact">
                            Get Data Recovery Quote
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* Upgrade Services */}
            <TabsContent value="upgrade">
              <div className="grid lg:grid-cols-2 gap-8">
                {upgradeServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="h-full">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <service.icon className="w-6 h-6 text-[#1e3a5f]" />
                          {service.title}
                        </CardTitle>
                        <p className="text-gray-600">{service.description}</p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {service.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                        <Button className="w-full mt-6" asChild>
                          <Link to="/contact">
                            Get Upgrade Quote
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Supported Devices */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Supported Devices</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We service all Apple devices across all our service categories
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportedDevices.map((device, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center h-full">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 mx-auto mb-4 bg-[#1e3a5f] rounded-full flex items-center justify-center">
                      <device.icon className="w-8 h-8 text-[#f5e6d3]" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{device.name}</h3>
                    <p className="text-gray-600 text-sm">{device.models}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Contact us today to setup your business account or get a quote for any of our services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-[#1e3a5f] hover:bg-[#152d47] text-[#f5e6d3]">
                <Link to="/contact">
                  <Building2 className="w-5 h-5 mr-2" />
                  Contact Us
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-[#1e3a5f] text-[#1e3a5f] hover:bg-[#1e3a5f] hover:text-[#f5e6d3]">
                <Mail className="w-5 h-5 mr-2" />
                business@macservice.np
              </Button>
              <Button size="lg" variant="outline" className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white">
                <Phone className="w-5 h-5 mr-2" />
                +977 9841398813
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
