import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Shield,
  Server,
  Network,
  Phone,
  Camera,
  HardDrive,
  Users,
  Headset,
} from "lucide-react";

const Business = () => {
  const services = [
    {
      icon: Headset,
      title: "Managed Help Desk",
      description: "24/7 IT support for your team with rapid response times and expert guidance",
      features: [
        "Remote & on-site support",
        "Ticketing system",
        "Priority response",
        "Asset management",
      ],
    },
    {
      icon: Shield,
      title: "Managed Security",
      description: "Comprehensive security solutions including firewall, VPN, and threat protection",
      features: [
        "Firewall configuration",
        "VPN setup & management",
        "Email filtering",
        "Security audits",
      ],
    },
    {
      icon: HardDrive,
      title: "Backup & Disaster Recovery",
      description: "Automated backup solutions and business continuity planning",
      features: [
        "Cloud & local backups",
        "Automated scheduling",
        "Quick recovery",
        "Data encryption",
      ],
    },
    {
      icon: Network,
      title: "Networking Solutions",
      description: "Professional wired and wireless network design, installation, and management",
      features: [
        "Network design",
        "Wi-Fi installation",
        "Switch configuration",
        "Performance monitoring",
      ],
    },
    {
      icon: Phone,
      title: "VoIP Systems",
      description: "Modern business phone systems with advanced features and reliability",
      features: [
        "PBX setup",
        "Call routing",
        "Conference bridges",
        "Mobile integration",
      ],
    },
    {
      icon: Camera,
      title: "Surveillance & Access Control",
      description: "Security camera installation and access control systems for your business",
      features: [
        "IP camera systems",
        "Video recording",
        "Access control",
        "Mobile monitoring",
      ],
    },
    {
      icon: Server,
      title: "Server Management",
      description: "Professional server setup, maintenance, and monitoring services",
      features: [
        "Server installation",
        "Performance tuning",
        "Security updates",
        "Monitoring & alerts",
      ],
    },
    {
      icon: Users,
      title: "Vendor Management",
      description: "Coordinate all your technology vendors through a single point of contact",
      features: [
        "Single point of contact",
        "Vendor coordination",
        "Cost optimization",
        "Service oversight",
      ],
    },
  ];

  const industries = [
    "Education & Schools",
    "Healthcare Clinics",
    "Retail & E-commerce",
    "Professional Services",
    "Hospitality",
    "NGOs & Non-profits",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-b from-background to-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Business & Education IT Solutions
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Comprehensive IT services for businesses and educational institutions in Nepal. 
              From help desk to infrastructure—we've got you covered.
            </p>
            <Button size="lg" asChild>
              <a href="#contact">Request a Quote</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our IT Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              End-to-end technology solutions tailored to your organization's needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                  </div>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="bg-muted/30 py-16 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Industries We Serve</h2>
              <p className="text-lg text-muted-foreground">
                Trusted by organizations across multiple sectors
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {industries.map((industry, index) => (
                <Card key={index} className="bg-background">
                  <CardContent className="p-6 text-center">
                    <span className="font-medium">{industry}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How We Work</h2>
              <p className="text-lg text-muted-foreground">
                Simple, transparent process from consultation to ongoing support
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Discovery Call",
                  description: "We learn about your business, challenges, and technology goals",
                },
                {
                  step: "02",
                  title: "Custom Proposal",
                  description: "Receive a detailed proposal with solutions, timeline, and pricing",
                },
                {
                  step: "03",
                  title: "Implementation & Support",
                  description: "Professional deployment and ongoing managed services",
                },
              ].map((phase, index) => (
                <div key={index} className="relative">
                  {index < 2 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-border -translate-x-1/2" />
                  )}
                  <div className="relative bg-card rounded-xl p-6 border border-border">
                    <div className="text-5xl font-bold text-primary/20 mb-4">{phase.step}</div>
                    <h3 className="font-semibold text-lg mb-2">{phase.title}</h3>
                    <p className="text-sm text-muted-foreground">{phase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Request a Quote</h2>
              <p className="text-lg opacity-90">
                Tell us about your IT needs and we'll get back to you within 24 hours
              </p>
            </div>
            <Card className="bg-background text-foreground">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Company Name</label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Your Company"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Industry</label>
                      <select className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary">
                        <option>Select Industry</option>
                        {industries.map((industry, index) => (
                          <option key={index}>{industry}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Contact Person</label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Full Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone</label>
                      <input
                        type="tel"
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="+977 98XXXXXXXX"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Services Interested In</label>
                    <textarea
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary min-h-[100px]"
                      placeholder="Please describe your IT needs..."
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Submit Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Business;
