import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
  Shield,
  Clock,
  Award,
  CheckCircle2,
  Phone,
  MessageCircle,
  Star,
  Wrench,
  Battery,
  Monitor,
  HardDrive,
  Smartphone,
  Laptop,
  Tablet,
  Watch,
  Droplets,
  Zap,
  Settings,
  Search,
  Calendar,
  MapPin,
  Users,
  BookOpen,
  ShoppingCart,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Info,
  ExternalLink
} from "lucide-react";

const Repairs = () => {
  const deviceCategories = [
    {
      name: "iPhone",
      icon: Smartphone,
      color: "bg-blue-500",
      models: [
        "iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16 Plus", "iPhone 16",
        "iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15 Plus", "iPhone 15",
        "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14 Plus", "iPhone 14",
        "iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 13", "iPhone 13 Mini",
        "iPhone 12 Pro Max", "iPhone 12 Pro", "iPhone 12", "iPhone 12 Mini",
        "iPhone 11 Pro Max", "iPhone 11 Pro", "iPhone 11", "iPhone SE (2020)",
        "iPhone XS Max", "iPhone XS", "iPhone XR", "iPhone X",
        "iPhone 8 Plus", "iPhone 8", "iPhone 7 Plus", "iPhone 7",
        "iPhone 6s Plus", "iPhone 6s", "iPhone 6 Plus", "iPhone 6",
        "iPhone 5", "iPhone 5s", "iPhone 5SE", "iPhone 4s"
      ],
      services: [
        "Screen Replacement", "LCD Replacement", "Battery Replacement",
        "Water Damage Repair", "iOS Issues Fix", "Motherboard Repairs",
        "Charging Port Repair", "Camera Repair", "Speaker Repair"
      ]
    },
    {
      name: "MacBook",
      icon: Laptop,
      color: "bg-gray-600",
      models: [
        "MacBook Pro 16-inch 2023", "MacBook Pro 14-inch 2023", "MacBook Pro 13-inch 2022",
        "MacBook Pro 16-inch 2021", "MacBook Pro 14-inch 2021", "MacBook Pro 13-inch 2020",
        "MacBook Pro 15-inch 2019", "MacBook Pro 13-inch 2019", "MacBook Pro 16-inch 2019",
        "MacBook Pro 15-inch 2018", "MacBook Pro 13-inch 2018", "MacBook Pro 15-inch 2017",
        "MacBook Pro 13-inch 2017", "MacBook Pro 15-inch 2016", "MacBook Pro 13-inch 2016",
        "MacBook Pro Retina 15-inch", "MacBook Pro Retina 13-inch", "MacBook 12-inch",
        "MacBook Air 15-inch 2023", "MacBook Air 13-inch 2024", "MacBook Air 13-inch 2022",
        "MacBook Air 13-inch 2020", "MacBook Air 13-inch 2019", "MacBook Air 13-inch 2017",
        "MacBook Air 11-inch 2017"
      ],
      services: [
        "LCD Replacement", "Battery Replacement", "Keyboard Replacement",
        "Motherboard Repair", "TrackPad Replacement", "Speaker Replacement",
        "Water Damage Repair", "TouchBar Repair", "Fan Cleaning", "Hinge Repair"
      ]
    },
    {
      name: "iPad",
      icon: Tablet,
      color: "bg-purple-500",
      models: [
        "iPad Pro 12.9 Gen 6", "iPad Pro 12.9 Gen 5", "iPad Pro 12.9 Gen 4",
        "iPad Pro 12.9 Gen 3", "iPad Pro 12.9 Gen 2", "iPad Pro 12.9 Gen 1",
        "iPad Pro 11 Gen 4", "iPad Pro 11 Gen 3", "iPad Pro 11 Gen 2",
        "iPad Pro 11 Gen 1", "iPad Pro 10.5", "iPad Pro 9.7",
        "iPad 10", "iPad 9", "iPad 8", "iPad 7", "iPad 6", "iPad 5",
        "iPad Air 5", "iPad Air 4", "iPad Air 3", "iPad Air 2",
        "iPad Mini 6", "iPad Mini 5", "iPad Mini 4", "iPad Mini 3",
        "iPad 2", "iPad 3", "iPad 4", "iPad 9.7"
      ],
      services: [
        "Screen Repair", "LCD Repair", "Battery Replacement",
        "Motherboard Repair", "Logic Board Repair", "Charging Port Repair"
      ]
    },
    {
      name: "iMac",
      icon: Monitor,
      color: "bg-green-500",
      models: [
        "iMac 24-inch 2024 M4", "iMac 24-inch 2023 M3", "iMac 24-inch 2021 M1",
        "iMac 27-inch 2019-20", "iMac 27-inch 2017", "iMac 27-inch 2013-24",
        "iMac 21-inch 2019", "iMac 21-inch 2017", "iMac 21-inch 2013"
      ],
      services: [
        "OS Re-installation", "LED Replacement", "Display Glass Replacement",
        "Logic Board Repair", "Graphic Card Repair", "PSU/Power Supply Repair",
        "Motherboard Repair", "RAM Upgrade", "SSD Upgrade"
      ]
    },
    {
      name: "Apple Watch",
      icon: Watch,
      color: "bg-red-500",
      models: [
        "Ultra 2 - 49mm", "Ultra - 49mm", "Series 10 - 41mm/48mm",
        "Series 9 - 41mm/45mm", "Series 8 - 41mm/45mm", "Series 7 - 41mm/45mm",
        "Series 6 - 40mm/44mm", "Series 5 - 40mm/44mm", "Series 4 - 40mm/44mm",
        "Series 3 - 42mm/48mm", "Series SE"
      ],
      services: [
        "Screen Replacement", "Battery Replacement", "Band Replacement",
        "Water Damage Repair", "Button Repair", "Crown Repair"
      ]
    }
  ];

  const repairFeatures = [
    {
      icon: Shield,
      title: "Free Diagnostic",
      description: "Verify faulty parts with no obligation - no fix, no fee"
    },
    {
      icon: Clock,
      title: "Fast Turnaround",
      description: "Same-day repairs for iPhone and MacBook, 3 days for data recovery"
    },
    {
      icon: Award,
      title: "Certified Technicians",
      description: "Trained professionals with Apple certification"
    },
    {
      icon: CheckCircle2,
      title: "6 Month Warranty",
      description: "Up to 6 months warranty on MacBook repairs"
    },
    {
      icon: HardDrive,
      title: "Data Recovery",
      description: "In-built flash storage recovery, nano chip for severe cases"
    },
    {
      icon: Droplets,
      title: "Water Damage Repair",
      description: "Specialized water damage assessment and repair"
    }
  ];

  const commonIssues = [
    {
      device: "MacBook",
      issues: [
        "Broken Mac LCD", "Mac Battery", "Keyboard Repair", "Motherboard Repair",
        "Mac Speaker Repair", "TrackPad Repair", "Water Damage", "Overheating"
      ]
    },
    {
      device: "iPhone",
      issues: [
        "Cracked Screen", "Battery Life", "Charging Issues", "Water Damage",
        "iOS Problems", "Camera Issues", "Speaker Problems", "Touch Issues"
      ]
    },
    {
      device: "iPad",
      issues: [
        "Screen Damage", "Battery Problems", "Charging Port", "Touch Issues",
        "Logic Board", "Display Problems", "Button Issues", "Water Damage"
      ]
    }
  ];

  const achievements = [
    { number: "10,000+", label: "Devices Repaired" },
    { number: "5★", label: "Customer Rating" },
    { number: "50+", label: "Tons E-Waste Saved" },
    { number: "24/7", label: "Support Available" }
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
              Premium Apple Device Repairs
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-[#f5e6d3]/90 max-w-3xl mx-auto">
              Expert repairs for all Apple devices with genuine parts, fast turnaround, and comprehensive warranty
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-[#f5e6d3] text-[#1e3a5f] hover:bg-white transition-colors">
                <Link to="/book">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Repair Now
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

      {/* Repair Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Our Repair Services?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional Apple device repairs with the highest quality parts and expert technicians
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {repairFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 mx-auto mb-4 bg-[#1e3a5f] rounded-full flex items-center justify-center">
                      <feature.icon className="w-8 h-8 text-[#f5e6d3]" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Device Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Repair Services by Device</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive repair services for all Apple devices with model-specific expertise
            </p>
          </motion.div>

          <Tabs defaultValue="iPhone" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-8">
              {deviceCategories.map((category) => (
                <TabsTrigger key={category.name} value={category.name} className="flex items-center gap-2">
                  <category.icon className="w-4 h-4" />
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {deviceCategories.map((category) => (
              <TabsContent key={category.name} value={category.name}>
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Models */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <category.icon className="w-6 h-6" />
                        {category.name} Models We Repair
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {category.models.map((model, index) => (
                          <Badge key={index} variant="secondary" className="justify-start p-2">
                            {model}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Services */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Wrench className="w-6 h-6" />
                        {category.name} Repair Services
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {category.services.map((service, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                            <CheckCircle className="w-5 h-5 text-green-500" />
                            <span className="font-medium">{service}</span>
                          </div>
                        ))}
                      </div>
                      <Button className="w-full mt-6" asChild>
                        <Link to="/book">
                          Book {category.name} Repair
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Common Issues */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Common Repair Issues</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We fix all common Apple device problems with expert precision
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {commonIssues.map((device, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-center">{device.device} Issues</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {device.issues.map((issue, issueIndex) => (
                        <div key={issueIndex} className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-orange-500" />
                          <span>{issue}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gradient-to-br from-[#1e3a5f] to-[#2c5282]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">We Have Achieved</h2>
            <p className="text-lg text-[#f5e6d3]/90 max-w-2xl mx-auto">
              Trusted by thousands of customers across Nepal
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center text-white"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2 text-[#f5e6d3]">
                  {achievement.number}
                </div>
                <div className="text-lg font-medium">{achievement.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get answers to common questions about our repair services
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Do you charge for diagnosis?</AccordionTrigger>
                <AccordionContent>
                  No, we provide free diagnostic services. We'll identify the issue and provide a quote with no obligation. No fix, no fee policy.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>What parts do you use?</AccordionTrigger>
                <AccordionContent>
                  We use the highest quality parts available on the market, including genuine Apple parts when possible, ensuring longevity and optimal performance.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>How long does it take to fix?</AccordionTrigger>
                <AccordionContent>
                  Most iPhone and MacBook repairs are completed same-day. Complex repairs like data recovery take 3 days. Water damage repairs are completed within 24 hours.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>Do you offer warranty?</AccordionTrigger>
                <AccordionContent>
                  Yes, we offer up to 6 months warranty on MacBook repairs and 3 months on other devices. All repairs come with our quality guarantee.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger>How do I find my device model number?</AccordionTrigger>
                <AccordionContent>
                    For MacBook: Go to Apple menu → About This Mac. For iPhone: Settings → General → About. For iPad: Settings → General → About. We can also help identify your model.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Your Device Fixed?</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Book your repair appointment today or visit our Kathmandu location for walk-in service
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-[#1e3a5f] hover:bg-[#152d47] text-[#f5e6d3]">
                <Link to="/book">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Online
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-[#1e3a5f] text-[#1e3a5f] hover:bg-[#1e3a5f] hover:text-[#f5e6d3]">
                <MapPin className="w-5 h-5 mr-2" />
                Visit Store
              </Button>
              <Button size="lg" variant="outline" className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white">
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Repairs;