import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";

const HelpSection = () => {
  return (
    <section className="py-16 text-white" style={{ backgroundColor: '#1A3042' }}>
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#F5F5DC' }}>
            Need Help Finding the Right Product?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: '#F5F5DC' }}>
            Our experts can help you find the perfect Apple product or Mac part for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Primary call button - navy → blue gradient, cream text */}
            <Button
              size="lg"
              className="px-6 py-6 bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] text-[#f5e6d3] hover:from-[#24486e] hover:to-[#346396] focus-visible:ring-2 focus-visible:ring-[#f5e6d3]/60"
              asChild
            >
              <a href="tel:+9779841398813" aria-label="Call +977 9841398813">
                <Phone className="w-5 h-5 mr-2" />
                Call +977 9841398813
              </a>
            </Button>
            {/* Secondary WhatsApp button - match primary gradient for consistency */}
            <Button
              size="lg"
              className="px-6 py-6 bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] text-[#f5e6d3] hover:from-[#24486e] hover:to-[#346396] focus-visible:ring-2 focus-visible:ring-[#f5e6d3]/60"
              asChild
            >
              <a href="https://wa.me/9779841398813" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HelpSection;


