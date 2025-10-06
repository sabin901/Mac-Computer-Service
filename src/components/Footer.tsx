import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#1e3a5f]">
      <div className="container mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <img src="/logo1.png" alt="Mac Computer Service" className="h-16 w-16 rounded-full ring-2 ring-[#f5e6d3]/20" />
              <div className="flex flex-col">
                <span className="font-bold text-[#f5e6d3] text-xl">Mac Computer Service</span>
                <span className="text-sm text-[#f5e6d3]/80">Apple Repair You Trust, Done Right Always.</span>
              </div>
            </div>
            <p className="text-base text-[#f5e6d3]/80 mb-2 leading-relaxed">
              Best Apple Repair Service in Nepal
            </p>
            <p className="text-base text-[#f5e6d3]/80 mb-6 leading-relaxed">
              Your device, treated like ours. Authorized-grade Apple repairs and premium devices in Kathmandu.
            </p>
            <div className="flex items-start space-x-3 text-base text-[#f5e6d3]/80">
              <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0 text-[#f5e6d3]" />
              <span>Putalisadak, Kathmandu, Nepal</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-[#f5e6d3] mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-3 text-base">
              <li><Link to="/shop" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">Shop Devices</Link></li>
              <li><Link to="/repairs" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">Repair Services</Link></li>
              <li><Link to="/book" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">Book Service</Link></li>
              <li><Link to="/community" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">Community</Link></li>
              <li><Link to="/about" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">About Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-[#f5e6d3] mb-6 text-lg">Services</h3>
            <ul className="space-y-3 text-base">
              <li><Link to="/repairs/iphone" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">iPhone Repair</Link></li>
              <li><Link to="/repairs/macbook" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">MacBook Repair</Link></li>
              <li><Link to="/repairs/ipad" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">iPad Repair</Link></li>
              <li><Link to="/repairs/data-recovery" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">Data Recovery</Link></li>
              <li><Link to="/business" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">Business IT</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-[#f5e6d3] mb-6 text-lg">Contact</h3>
            <ul className="space-y-4 text-base">
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#f5e6d3]" />
                <a href="tel:+9779841398813" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">
                  +977 9841398813
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-[#f5e6d3]" />
                <a href="mailto:info@macservice.np" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">
                  info@macservice.np
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="h-5 w-5 mt-0.5 text-[#f5e6d3] flex-shrink-0" />
                <div className="text-[#f5e6d3]/80 leading-relaxed">
                  <p>Sun-Fri: 10:00 AM - 7:00 PM</p>
                  <p className="mt-1">Saturday: Closed</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#f5e6d3]/20 mt-12 pt-10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-base text-[#f5e6d3]/80">
              © {new Date().getFullYear()} Mac Computer Service. All rights reserved.
            </p>
            <div className="flex space-x-8 text-base">
              <Link to="/privacy" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">Privacy</Link>
              <Link to="/terms" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">Terms</Link>
              <Link to="/warranty" className="text-[#f5e6d3]/80 hover:text-[#f5e6d3] transition-colors duration-300">Warranty</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
