import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, Phone, X, ShoppingCart } from "lucide-react";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/contexts/CartContext";
import { Badge } from "@/components/ui/badge";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { state, toggleCart } = useCart();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Repairs", href: "/repairs" },
    { name: "Services", href: "/business" },
    { name: "Shop", href: "/shop" },
    { name: "Community", href: "/community" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-[#1e3a5f] via-[#2a4a6b] to-[#1e3a5f] backdrop-blur-md border-b border-[#f5e6d3]/20 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20 lg:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 md:space-x-3 group">
            <div className="relative">
              <img 
                src="/logo1.png" 
                alt="Mac Computer Service" 
                className="h-8 w-8 md:h-10 md:w-10 lg:h-12 lg:w-12 rounded-full ring-1 md:ring-2 ring-[#f5e6d3] shadow-md group-hover:ring-[#f5e6d3]/80 transition-all duration-300" 
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#f5e6d3]/20 to-transparent"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg md:text-2xl lg:text-3xl text-[#f5e6d3] group-hover:text-white transition-colors duration-300">
                Mac Computer Service
              </span>
              <span className="text-xs md:text-sm lg:text-base text-[#f5e6d3]/80 -mt-1 group-hover:text-[#f5e6d3] transition-colors duration-300 hidden sm:block">Apple Repairs You Trust, Done Right Always.</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navigation.map((item, index) => {
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-base font-medium text-[#f5e6d3]/90 hover:text-[#f5e6d3] transition-colors relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#f5e6d3] group-hover:w-full transition-all duration-300"></span>
                </Link>
              );
            })}
          </div>

          {/* CTA and Contact Info */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-4 px-5 py-3 bg-[#f5e6d3]/10 rounded-full border border-[#f5e6d3]/30 backdrop-blur-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-[#f5e6d3]" />
                <a href="tel:+9779841398813" className="text-base font-medium text-[#f5e6d3] hover:text-white transition-colors">
                  +977 9841398813
                </a>
              </div>
            </div>
            
            {/* Cart Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleCart}
              className="relative text-[#f5e6d3] hover:text-white hover:bg-[#f5e6d3]/10 transition-all duration-300"
            >
              <ShoppingCart className="h-6 w-6" />
              {state.totalItems > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
                >
                  {state.totalItems}
                </Badge>
              )}
            </Button>
            
            <Button size="default" asChild className="bg-[#f5e6d3] hover:bg-white text-[#1e3a5f] hover:text-[#1e3a5f] border-2 border-[#f5e6d3] hover:border-white transition-all duration-300 shadow-lg font-semibold px-6 py-2">
              <Link to="/book">Book Service</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Button variant="ghost" size="default" className="text-[#f5e6d3] hover:text-white hover:bg-[#f5e6d3]/10 p-3 transition-all duration-300">
                  <AnimatePresence mode="wait">
                    {isOpen ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <X className="h-6 w-6" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Menu className="h-6 w-6" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>
              </motion.div>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] bg-gradient-to-b from-[#1e3a5f] to-[#2c5282] backdrop-blur-md border-l border-[#f5e6d3]/20">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col space-y-8 mt-8 h-full"
              >
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="flex items-center space-x-4 pb-6 border-b border-[#f5e6d3]/20"
                >
                  <motion.img 
                    src="/logo1.png" 
                    alt="Mac Computer Service" 
                    className="h-8 w-8 rounded-full ring-1 ring-[#f5e6d3] shadow-md"
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    loading="eager"
                  />
                  <div>
                    <div className="font-bold text-xl text-[#f5e6d3]">Mac Computer Service</div>
                    <div className="text-sm text-[#f5e6d3]/80">Apple Repairs You Trust, Done Right Always.</div>
                  </div>
                </motion.div>
                
                <div className="flex-1 space-y-4">
                  {navigation.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                    >
                      <Link
                        to={item.href}
                        onClick={() => setIsOpen(false)}
                        className="block text-lg font-medium text-[#f5e6d3]/90 hover:text-[#f5e6d3] transition-all duration-300 hover:translate-x-3 hover:bg-[#f5e6d3]/10 rounded-lg px-4 py-3 group"
                      >
                        <motion.span
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.2 }}
                          className="block"
                        >
                          {item.name}
                        </motion.span>
                      </Link>
                    </motion.div>
                  ))}
                  
                  {/* Action Buttons integrated into navigation */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 + navigation.length * 0.1 }}
                    className="space-y-3"
                  >
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button className="w-full bg-[#f5e6d3] hover:bg-white text-[#1e3a5f] border-2 border-[#f5e6d3] hover:border-white font-semibold py-3 transition-all duration-300 shadow-lg" asChild>
                        <Link to="/book" onClick={() => setIsOpen(false)}>
                          Book Repair
                        </Link>
                      </Button>
                    </motion.div>
                    
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button 
                        onClick={() => {
                          toggleCart();
                          setIsOpen(false);
                        }}
                        className="w-full bg-[#1e3a5f] hover:bg-[#2c5282] text-[#f5e6d3] border-2 border-[#1e3a5f] hover:border-[#2c5282] font-semibold py-3 transition-all duration-300 shadow-lg relative"
                      >
                        <ShoppingCart className="h-5 w-5 mr-2" />
                        <span className="font-semibold text-lg">Cart</span>
                        {state.totalItems > 0 && (
                          <Badge 
                            variant="destructive" 
                            className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
                          >
                            {state.totalItems}
                          </Badge>
                        )}
                      </Button>
                    </motion.div>
                    
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button className="w-full bg-[#f5e6d3] hover:bg-[#1e3a5f] text-[#1e3a5f] hover:text-[#f5e6d3] border-2 border-[#f5e6d3] hover:border-[#1e3a5f] font-semibold py-3 transition-all duration-300 shadow-lg" asChild>
                        <a href="tel:+9779841398813" className="flex items-center justify-center">
                          <Phone className="h-5 w-5 mr-2" />
                          <span className="font-semibold text-lg">+977 9841398813</span>
                        </a>
                      </Button>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
