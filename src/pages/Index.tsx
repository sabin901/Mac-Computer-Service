import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import useResourcePreloader from "@/hooks/useResourcePreloader";
import useAppleScroll from "@/hooks/useAppleScroll";
import useAppleAnimations from "@/hooks/useAppleAnimations";
import AddToCartButton from "@/components/AddToCartButton";
import HelpSection from "@/components/HelpSection";
import heroImage from "@/assets/tech-workspace.jpg";
import repairImage from "@/assets/repair-workspace.jpg";
import iphoneImage from "@/assets/iphone-repair.jpg";
import macbookImage from "@/assets/macbook-pro.jpg";
import ipadImage from "@/assets/ipad-air.jpg";
import watchImage from "@/assets/apple-watch.jpg";
import {
  Shield,
  Clock,
  Award,
  CheckCircle2,
} from "lucide-react";

const Index = () => {
  const { preloadCriticalImages, preloadLazyImages } = useResourcePreloader();
  const { observeElement } = useAppleScroll();
  const { fadeIn, scaleIn, staggerAnimation } = useAppleAnimations();
  const gridRef = useRef<HTMLDivElement>(null);

  // Simplified resource loading to prevent blank pages
  useEffect(() => {
    // Only preload critical images to prevent conflicts
    const criticalImages = [
      '/images/herobar/iPhone 17 Pro.jpg',
      '/images/herobar/Iphone Air1.jpg',
      '/images/herobar/Apple Watch.jpg'
    ];

    criticalImages.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Simplified grid animation to prevent blank states
  useEffect(() => {
    if (gridRef.current) {
      const gridItems = gridRef.current.querySelectorAll('.grid-item');
      gridItems.forEach((item, index) => {
        setTimeout(() => {
          item.classList.add('opacity-100', 'scale-100');
        }, index * 50);
      });
    }
  }, []);

  const devices = [
    { image: iphoneImage, name: "iPhone", href: "/repairs/iphone" },
    { image: macbookImage, name: "MacBook", href: "/repairs/macbook" },
    { image: ipadImage, name: "iPad", href: "/repairs/ipad" },
    { image: watchImage, name: "Apple Watch", href: "/repairs/watch" },
    { image: repairImage, name: "iMac", href: "/repairs/imac" },
    { image: heroImage, name: "Other Devices", href: "/repairs/other" },
  ];

  const trustBadges = [
    { icon: Shield, text: "Genuine Parts" },
    { icon: Award, text: "Certified Technicians" },
    { icon: Clock, text: "Fast Turnaround" },
    { icon: CheckCircle2, text: "Warranty Included" },
  ];

  const featuredProducts = [
    { id: "iphone-15-pro", name: "iPhone 15 Pro", storage: "256GB", price: "Call for price", image: iphoneImage },
    { id: "macbook-air-m2", name: "MacBook Air M2", storage: "512GB", price: "Call for price", image: macbookImage },
    { id: "ipad-pro-11", name: "iPad Pro 11\"", storage: "128GB", price: "Call for price", image: ipadImage },
    { id: "apple-watch-series-9", name: "Apple Watch Series 9", storage: "GPS", price: "Call for price", image: watchImage },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section - 11 Premium Products */}
      <section className="bg-gradient-to-b from-white via-gray-50 to-white pt-10 pb-14">
        <div className="container mx-auto px-4">
          {/* Optimized Apple-Style Grid - Ultra Smooth */}
          <div 
            ref={gridRef}
            className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-12 gap-1 md:gap-2 max-w-[1600px] mx-auto auto-rows-[140px] sm:auto-rows-[180px] md:auto-rows-[220px] scroll-container"
          >
            
            {/* 1. iPhone 17 Pro Max - Large Hero (col-span-6, row-span-2) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.15, delay: 0.01, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="col-span-2 sm:col-span-4 md:col-span-6 row-span-2 grid-item opacity-0 scale-95"
            >
              <Link to="/shop" className="group block relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-150 h-full">
                <div className="relative h-full bg-black">
                  <img
                    src="/images/herobar/iPhone 17 Pro.jpg"
                    alt="iPhone 17 Pro Max"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    loading="eager" 
                    fetchPriority="high"
                    decoding="async"
                    width={600}
                    height={440}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/90 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-[#f5e6d3] z-10">
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-1 md:mb-2">iPhone 17 Pro Max</h3>
                    <p className="text-xs sm:text-sm md:text-base opacity-90">Triple camera system</p>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* 2. iPhone Air - Wide Horizontal (col-span-6, row-span-2) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15, delay: 0.02, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="col-span-2 sm:col-span-4 md:col-span-6 row-span-2 grid-item opacity-0 scale-95"
            >
              <Link to="/shop" className="group block relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-150 h-full">
                <div className="relative h-full bg-white">
                  <img
                    src="/images/herobar/Iphone Air1.jpg"
                    alt="iPhone Air"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    loading="eager" 
                    fetchPriority="high"
                    decoding="async"
                    width={600}
                    height={440}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a5f]/85 via-[#1e3a5f]/30 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-[#f5e6d3]">
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-1 md:mb-2">iPhone Air</h3>
                    <p className="text-xs sm:text-sm md:text-base opacity-90">Ultra-thin design</p>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* 3. Apple Watch - Bigger (col-span-4, row-span-3) */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.15, delay: 0.03, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="col-span-2 sm:col-span-4 md:col-span-4 row-span-3 grid-item opacity-0 scale-95"
            >
              <Link to="/shop" className="group block relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-150 h-full">
                <div className="relative h-full bg-gradient-to-br from-slate-900 via-gray-800 to-black">
                  <img
                    src="/images/herobar/Apple Watch.jpg"
                    alt="Apple Watch"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    loading="lazy"
                    decoding="async"
                    width={400}
                    height={660}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/95 via-[#1e3a5f]/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 text-[#f5e6d3]">
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-1 md:mb-2">Apple Watch</h3>
                    <p className="text-xs sm:text-sm md:text-base opacity-90">Complete ecosystem</p>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* 4. Apple Pencil - Broader (col-span-3, row-span-2) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15, delay: 0.04, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="col-span-2 sm:col-span-4 md:col-span-3 row-span-2 grid-item opacity-0 scale-95"
            >
              <Link to="/shop" className="group block relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-150 h-full">
                <div className="relative h-full bg-gradient-to-br from-amber-50 via-yellow-100 to-orange-100">
                  <img
                    src="/images/herobar/pen.jpg"
                    alt="Apple Pencil"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    loading="lazy"
                    decoding="async"
                    width={300}
                    height={440}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/85 via-[#1e3a5f]/30 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 text-[#f5e6d3]">
                    <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold mb-1">Apple Pencil</h3>
                    <p className="text-xs opacity-90">Creative precision</p>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* 5. iPad Air - Smaller (col-span-5, row-span-2) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15, delay: 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="col-span-2 sm:col-span-4 md:col-span-5 row-span-2 grid-item opacity-0 scale-95"
            >
              <Link to="/shop" className="group block relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-150 h-full">
                <div className="relative h-full bg-white">
                  <img
                    src="/images/herobar/ipad.jpg"
                    alt="iPad Air"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    loading="lazy"
                    decoding="async"
                    width={500}
                    height={440}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a5f]/85 via-[#1e3a5f]/30 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-[#f5e6d3]">
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-1 md:mb-2">iPad Air</h3>
                    <p className="text-xs sm:text-sm md:text-base opacity-90">Four stunning colors</p>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* 6. Apple Ecosystem - Vertical flow (col-span-4, row-span-2) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15, delay: 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="col-span-2 sm:col-span-4 md:col-span-4 row-span-2"
            >
              <Link to="/shop" className="group block relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-150 h-full">
                <div className="relative h-full bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
                  <img
                    src="/images/ecosystem1.jpg"
                    alt="Apple Ecosystem"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    loading="lazy"
                    decoding="async"
                    width={400}
                    height={440}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/85 via-[#1e3a5f]/30 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 text-[#f5e6d3]">
                    <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold mb-1">Apple Ecosystem</h3>
                    <p className="text-xs opacity-90">Complete device collection</p>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* 7. iPhone 16 Pro - Wide as iPad Air (col-span-4, row-span-2) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.15, delay: 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="col-span-2 sm:col-span-4 md:col-span-4 row-span-2"
            >
              <Link to="/shop" className="group block relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <div className="relative h-full bg-gradient-to-br from-slate-50 to-slate-200">
                  <img
                    src="/images/herobar/iPhone 16 Pro .jpg"
                    alt="iPhone 16 Pro"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    loading="lazy"
                    decoding="async"
                    width={400}
                    height={440}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 text-[#f5e6d3]">
                    <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold mb-1">iPhone 16 Pro</h3>
                    <p className="text-xs opacity-90">Advanced camera</p>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* 8. iPhone 14 Pro Max - Extended to cover gap (col-span-4, row-span-3) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.15, delay: 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="col-span-2 sm:col-span-4 md:col-span-4 row-span-3 grid-item opacity-0 scale-95"
            >
              <Link to="/shop" className="group block relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-full">
                <div className="relative h-full bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100">
                  <img
                    src="/images/herobar/iphone 14 pro max.jpg"
                    alt="iPhone 14 Pro Max"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    loading="lazy"
                    decoding="async"
                    width={400}
                    height={660}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 text-[#f5e6d3]">
                    <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold mb-1">iPhone 14 Pro Max</h3>
                    <p className="text-xs opacity-90">Purple titanium</p>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* 9. Services - Far left (col-span-2, row-span-2) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15, delay: 0.09, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="col-span-2 sm:col-span-4 md:col-span-4 row-span-2"
            >
              <Link to="/business" className="group block relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-150 h-full">
                <div className="relative h-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500">
                  <img
                    src="/images/herobar/Services.jpg"
                    alt="Services"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    loading="lazy"
                    decoding="async"
                    width={400}
                    height={440}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/95 via-[#1e3a5f]/60 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 text-[#f5e6d3]">
                    <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold mb-1">Services</h3>
                    <p className="text-xs opacity-90">Business IT</p>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* 10. Board Repair - To the right (col-span-2, row-span-2) */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.15, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="col-span-2 sm:col-span-4 md:col-span-4 row-span-2"
            >
              <Link to="/repairs" className="group block relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-150 h-full">
                <div className="relative h-full bg-gradient-to-br from-cyan-900 to-orange-900">
                  <img
                    src="/images/herobar/repair.jpg"
                    alt="Board Repair"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    loading="lazy"
                    decoding="async"
                    width={500}
                    height={440}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/90 via-[#1e3a5f]/40 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 text-[#f5e6d3]">
                    <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold mb-1">Board Repair</h3>
                    <p className="text-xs opacity-90">Circuit board fixes</p>
              </div>
              </div>
              </Link>
            </motion.div>


            {/* 11. Chargers & Cables - Horizontal (col-span-6, row-span-1) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15, delay: 0.11, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="col-span-2 sm:col-span-4 md:col-span-6 row-span-1 grid-item opacity-0 scale-95"
            >
              <Link to="/shop" className="group block relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <div className="relative h-full bg-white">
                  <img
                    src="/images/herobar/plugs.jpg"
                    alt="Chargers & Cables"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    loading="lazy"
                    decoding="async"
                    width={600}
                    height={220}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a5f]/85 via-[#1e3a5f]/30 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 text-[#f5e6d3]">
                    <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-1">Chargers & Cables</h3>
                    <p className="text-xs sm:text-sm opacity-90">USB-C, Lightning & more</p>
              </div>
            </div>
              </Link>
            </motion.div>

            {/* 12. Apple Vision Pro - Horizontal (col-span-6, row-span-1) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15, delay: 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="col-span-2 sm:col-span-4 md:col-span-6 row-span-1 grid-item opacity-0 scale-95"
            >
              <Link to="/shop" className="group block relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <div className="relative h-full bg-gradient-to-br from-slate-100 via-gray-100 to-zinc-100">
                  <img
                    src="/images/herobar/apple vision pro.jpeg"
                    alt="Apple Vision Pro"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                    loading="lazy"
                    decoding="async"
                    width={600}
                    height={220}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a5f]/85 via-[#1e3a5f]/30 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 text-[#f5e6d3]">
                    <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-1">Apple Vision Pro</h3>
                    <p className="text-xs sm:text-sm opacity-90">Spatial computing</p>
          </div>
        </div>
              </Link>
            </motion.div>

          </div>
        </div>
      </section>


      {/* Compact Feature Sections */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.4 }}
        className="py-16 bg-gradient-to-b from-white to-gray-50"
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {/* Repairs Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4 }}
            >
              <Link to="/repairs" className="group block relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-[320px]">
                <img 
                  src="/images/repair.jpg"
                  alt="Expert Repairs"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  width={600}
                  height={320}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/90 via-[#1e3a5f]/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-[#f5e6d3]">
                  <h3 className="text-3xl font-bold mb-2">Expert Repairs</h3>
                  <p className="text-sm opacity-90 mb-4">Professional chip-level & board repairs</p>
                  <span className="text-sm font-semibold inline-flex items-center gap-2">
                    Learn More <span>→</span>
                  </span>
          </div>
              </Link>
            </motion.div>

            {/* Shop Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4 }}
            >
              <Link to="/shop" className="group block relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-[320px]">
                <img 
                  src="/images/products.jpg"
                  alt="Shop Devices"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  width={600}
                  height={320}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/90 via-[#1e3a5f]/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-[#f5e6d3]">
                  <h3 className="text-3xl font-bold mb-2">Premium Devices</h3>
                  <p className="text-sm opacity-90 mb-4">Latest iPhones, MacBooks & accessories</p>
                  <span className="text-sm font-semibold inline-flex items-center gap-2">
                    Shop Now <span>→</span>
                  </span>
                    </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>


      {/* Browse Categories Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.4 }}
        className="py-12 bg-white"
      >
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.3 }}
            className="text-2xl md:text-3xl font-bold text-center mb-8"
          >
            What to Buy Next
          </motion.h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 max-w-6xl mx-auto">
            {[
              { name: "Phones", image: "/images/Iphone.jpg", link: "/shop" },
              { name: "MacBook", image: "/images/macbook.jpg", link: "/shop" },
              { name: "Accessories", image: "/images/accesories.jpg", link: "/shop" },
              { name: "Watches", image: "/images/watch_m.jpg", link: "/shop" },
              { name: "iPads", image: "/images/iPads_browse.jpg", link: "/shop" },
              { name: "Sound", image: "/images/Sound.jpg", link: "/shop" },
              { name: "Repairs", image: "/images/repair.jpg", link: "/repairs" },
              { name: "Services", image: "/images/modern-stationary-collection-arrangement.jpg", link: "/business" },
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.3, delay: index * 0.03, ease: [0.23, 1, 0.32, 1] }}
              >
                <Link to={category.link} className="group block relative overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                  <div className="relative h-[160px] md:h-[200px]">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 ease-out"
                      loading="lazy"
                      width={300}
                      height={200}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/85 via-[#1e3a5f]/30 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-[#f5e6d3]">
                      <h3 className="text-base md:text-lg font-bold">{category.name}</h3>
                    </div>
              </div>
              </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Book Repair Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.4 }}
        className="bg-gradient-to-br from-[#1e3a5f] via-[#2c5282] to-[#1e3a5f] py-16 md:py-24"
      >
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#f5e6d3]">Book Your Repair Today</h2>
            <p className="text-lg text-[#f5e6d3]/80 max-w-2xl mx-auto">
              Fast, professional Apple device repairs with genuine parts. Book online or visit our Kathmandu location.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Online Booking Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="group"
            >
              <Link to="/book" className="block relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 h-[300px] md:h-[350px]">
                <div className="relative h-full bg-gradient-to-br from-[#f5e6d3] via-[#f7f3e9] to-[#f5e6d3]">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/20 via-transparent to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-[#1e3a5f] p-8">
                      <div className="w-16 h-16 mx-auto mb-4 bg-[#1e3a5f] rounded-full flex items-center justify-center">
                        <svg className="w-8 h-8 text-[#f5e6d3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-4">Book Online</h3>
                      <p className="text-lg opacity-80 mb-6">Schedule your repair appointment online</p>
                      <div className="inline-flex items-center text-[#1e3a5f] font-semibold text-lg group-hover:text-[#2c5282] transition-colors duration-300">
                        Book Now
                        <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
            </div>
          </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Visit Store Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="group"
            >
              <Link to="/contact" className="block relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 h-[300px] md:h-[350px]">
                <div className="relative h-full bg-gradient-to-br from-white via-gray-50 to-white">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/20 via-transparent to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-[#1e3a5f] p-8">
                      <div className="w-16 h-16 mx-auto mb-4 bg-[#1e3a5f] rounded-full flex items-center justify-center">
                        <svg className="w-8 h-8 text-[#f5e6d3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-4">Visit Store</h3>
                      <p className="text-lg opacity-80 mb-6">Walk-in repairs at our Kathmandu location</p>
                      <div className="inline-flex items-center text-[#1e3a5f] font-semibold text-lg group-hover:text-[#2c5282] transition-colors duration-300">
                        Get Directions
                        <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="text-center mt-12"
          >
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-[#f5e6d3]">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-lg font-semibold">+977 9841398813</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-lg font-semibold">Putalisadak, Kathmandu</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-lg font-semibold">Sun-Fri: 10:00 AM - 7:00 PM</span>
              </div>
          </div>
          </motion.div>
        </div>
      </motion.section>

      <HelpSection />

      {/* Testimonials */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.4 }}
        className="py-16 md:py-24"
      >
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-lg text-muted-foreground">
              Trusted by thousands in Kathmandu
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {[
              {
                quote: "Fast and professional service. My MacBook screen was replaced in just 3 hours with genuine parts. Highly recommend!",
                author: "Rajesh K.",
                role: "Business Owner",
              },
              {
                quote: "Best Apple service center in Kathmandu. The technicians are knowledgeable and pricing is very transparent.",
                author: "Sujata S.",
                role: "Designer",
              },
              {
                quote: "They recovered all my data from a water-damaged iPhone. Exceptional service and care. Thank you!",
                author: "Amit P.",
                role: "Photographer",
              },
              {
                quote: "After trying several repair shops in Kathmandu, I can confidently say Mac Computer Service is the best. Professional, reliable, and reasonably priced. If you need Apple device repair in Nepal, look no further!",
                author: "Chase McKinney",
                role: "International Business Consultant",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 h-full border-0">
                <CardContent className="p-6 space-y-4">
                    <div className="flex text-[#1e3a5f] mb-3">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 italic text-sm leading-relaxed">"{testimonial.quote}"</p>
                  <div className="pt-3 border-t border-gray-100">
                    <p className="font-semibold text-[#1e3a5f] text-sm">{testimonial.author}</p>
                    <p className="text-xs text-gray-500">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default Index;
