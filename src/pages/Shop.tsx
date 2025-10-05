import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ShoppingCart,
  Search,
  Heart,
  ShoppingBag,
  Smartphone,
  Laptop,
  Tablet,
  Watch,
  Wrench,
  Battery,
  Monitor,
  Keyboard,
  Cpu,
  Volume2,
  HardDrive,
  Phone,
  MessageCircle,
  ChevronDown,
  ChevronUp
} from "lucide-react";

const Shop = () => {
  // State for filters and functionality
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["all"]);
  const [expandedFilters, setExpandedFilters] = useState<{[key: string]: boolean}>({
    category: true,
    price: false,
    color: false,
    custom: false
  });
  const [visibleProducts, setVisibleProducts] = useState(12);
  const [cart, setCart] = useState<{[key: string]: number}>({});

  const appleProducts = {
    macbooks: [
      { id: "mb1", name: "MacBook Pro 14-inch M3 (2023)", storage: "512GB", price: "Call for price", category: "macbooks", chip: "M3" },
      { id: "mb2", name: "MacBook Pro 16-inch M3 Max (2023)", storage: "1TB", price: "Call for price", category: "macbooks", chip: "M3" },
      { id: "mb3", name: "MacBook Air 13-inch M3 (2024)", storage: "256GB", price: "Call for price", category: "macbooks", chip: "M3" },
      { id: "mb4", name: "MacBook Air 15-inch M3 (2024)", storage: "256GB", price: "Call for price", category: "macbooks", chip: "M3" },
      { id: "mb5", name: "MacBook Pro 14-inch M2 (2023)", storage: "512GB", price: "Call for price", category: "macbooks", chip: "M2" },
      { id: "mb6", name: "MacBook Pro 16-inch M2 (2023)", storage: "1TB", price: "Call for price", category: "macbooks", chip: "M2" },
      { id: "mb7", name: "MacBook Air 13-inch M2 (2022)", storage: "256GB", price: "Call for price", category: "macbooks", chip: "M2" },
      { id: "mb8", name: "MacBook Pro 13-inch M1 (2020)", storage: "256GB", price: "Call for price", category: "macbooks", chip: "M1" }
    ],
    iphones: [
      { id: "ip1", name: "iPhone 15 Pro Max", storage: "256GB", price: "Call for price", category: "iphones" },
      { id: "ip2", name: "iPhone 15 Pro", storage: "128GB", price: "Call for price", category: "iphones" },
      { id: "ip3", name: "iPhone 15", storage: "128GB", price: "Call for price", category: "iphones" },
      { id: "ip4", name: "iPhone 14 Pro Max", storage: "256GB", price: "Call for price", category: "iphones" },
      { id: "ip5", name: "iPhone 14 Pro", storage: "128GB", price: "Call for price", category: "iphones" },
      { id: "ip6", name: "iPhone 13 Pro Max", storage: "256GB", price: "Call for price", category: "iphones" }
    ],
    ipads: [
      { id: "ipad1", name: "iPad Pro 12.9-inch M2", storage: "256GB", price: "Call for price", category: "ipads" },
      { id: "ipad2", name: "iPad Pro 11-inch M2", storage: "128GB", price: "Call for price", category: "ipads" },
      { id: "ipad3", name: "iPad Air 5th Gen", storage: "256GB", price: "Call for price", category: "ipads" },
      { id: "ipad4", name: "iPad 10th Gen", storage: "64GB", price: "Call for price", category: "ipads" }
    ],
    accessories: [
      { id: "acc1", name: "AirPods Pro 2nd Gen", compatibility: "All Apple Devices", price: "Call for price", category: "accessories" },
      { id: "acc2", name: "Apple Watch Series 9", compatibility: "iPhone 6s or later", price: "Call for price", category: "accessories" },
      { id: "acc3", name: "Magic Keyboard", compatibility: "iPad Pro/Air", price: "Call for price", category: "accessories" },
      { id: "acc4", name: "Apple Pencil 2nd Gen", compatibility: "iPad Pro/Air", price: "Call for price", category: "accessories" }
    ]
  };

  const macParts = {
    batteries: [
      { id: "bat1", name: "MacBook Pro 14-inch Battery", compatibility: "2021-2023 Models", price: "Call for price", category: "batteries" },
      { id: "bat2", name: "MacBook Air M2 Battery", compatibility: "2022-2024 Models", price: "Call for price", category: "batteries" }
    ],
    screens: [
      { id: "scr1", name: "MacBook Pro 14-inch LCD", compatibility: "2021-2023 Models", price: "Call for price", category: "screens" },
      { id: "scr2", name: "MacBook Air 13-inch LCD", compatibility: "2020-2024 Models", price: "Call for price", category: "screens" }
    ],
    keyboards: [
      { id: "kb1", name: "MacBook Pro Keyboard Assembly", compatibility: "2016-2020 Models", price: "Call for price", category: "keyboards" },
      { id: "kb2", name: "MacBook Air Trackpad", compatibility: "2018-2024 Models", price: "Call for price", category: "keyboards" }
    ],
    motherboards: [
      { id: "mb1", name: "MacBook Pro M1 Logic Board", compatibility: "2020-2021 Models", price: "Call for price", category: "motherboards" },
      { id: "mb2", name: "MacBook Air M2 Logic Board", compatibility: "2022-2024 Models", price: "Call for price", category: "motherboards" }
    ],
    speakers: [
      { id: "spk1", name: "MacBook Pro Speaker Assembly", compatibility: "2016-2023 Models", price: "Call for price", category: "speakers" },
      { id: "spk2", name: "MacBook Air Speaker", compatibility: "2018-2024 Models", price: "Call for price", category: "speakers" }
    ],
    tools: [
      { id: "tool1", name: "iFixit Pro Tech Toolkit", compatibility: "Complete Set", price: "Call for price", category: "tools" },
      { id: "tool2", name: "Apple Diagnostic Software", compatibility: "USB Bootable Drive", price: "Call for price", category: "tools" }
    ]
  };

  // Combine all products
  const allProducts = [
    ...appleProducts.macbooks,
    ...appleProducts.iphones,
    ...appleProducts.ipads,
    ...appleProducts.accessories,
    ...macParts.batteries,
    ...macParts.screens,
    ...macParts.keyboards,
    ...macParts.motherboards,
    ...macParts.speakers,
    ...macParts.tools
  ];

  // Filter and sort products
  const filteredProducts = allProducts
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategories.includes("all") || selectedCategories.includes(product.category);
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.name.localeCompare(b.name); // Since all prices are "Call for price", sort by name
        case "price-high":
          return b.name.localeCompare(a.name);
        case "newest":
          return b.id.localeCompare(a.id);
        case "popular":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    })
    .slice(0, visibleProducts);

  // Toggle filter expansion
  const toggleFilter = (filterName: string) => {
    setExpandedFilters(prev => ({
      ...prev,
      [filterName]: !prev[filterName]
    }));
  };

  // Handle category selection
  const handleCategoryChange = (category: string, checked: boolean) => {
    if (category === "all") {
      setSelectedCategories(checked ? ["all"] : []);
    } else {
      setSelectedCategories(prev => {
        const newCategories = prev.filter(c => c !== "all");
        if (checked) {
          // Add the category if it's not already selected
          if (!newCategories.includes(category)) {
            return [...newCategories, category];
          }
          return newCategories;
        } else {
          // Remove the category
          const filtered = newCategories.filter(c => c !== category);
          // If no categories are selected, default to "all"
          return filtered.length === 0 ? ["all"] : filtered;
        }
      });
    }
  };

  // Add to cart functionality
  const addToCart = (productId: string) => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
    // You could add a toast notification here
    console.log(`Added product ${productId} to cart`);
  };

  // Load more products
  const loadMore = () => {
    setVisibleProducts(prev => prev + 12);
  };

  // Clear all filters
  const clearFilters = () => {
    setSelectedCategories(["all"]);
    setSearchTerm("");
    setSortBy("newest");
  };

  // Count active filters
  const getActiveFilterCount = () => {
    let count = 0;
    if (searchTerm) count++;
    if (sortBy !== "newest") count++;
    if (selectedCategories.length > 0 && !selectedCategories.includes("all")) count++;
    return count;
  };

  // Read more functionality
  const handleReadMore = (type: string) => {
    if (type === "brand-new") {
      // Navigate to brand new products or show modal
      console.log("Read more about brand new products");
    } else if (type === "preowned") {
      // Navigate to preowned products or show modal
      console.log("Read more about preowned products");
    }
  };

  const ProductCard = ({ product, isPreowned = false, isFlashSale = false, chipType = null }: { 
    product: any, 
    isPreowned?: boolean, 
    isFlashSale?: boolean, 
    chipType?: string | null 
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative"
    >
      <Card className="h-full hover:shadow-lg transition-shadow duration-300 border border-gray-200">
        <CardContent className="p-0">
          {/* Product Image */}
          <div className="relative h-48 bg-gray-100 rounded-t-lg flex items-center justify-center">
            <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
              {product.category === 'macbooks' && <Laptop className="w-8 h-8 text-gray-600" />}
              {product.category === 'iphones' && <Smartphone className="w-8 h-8 text-gray-600" />}
              {product.category === 'ipads' && <Tablet className="w-8 h-8 text-gray-600" />}
              {product.category === 'accessories' && <Watch className="w-8 h-8 text-gray-600" />}
              {product.category === 'batteries' && <Battery className="w-8 h-8 text-gray-600" />}
              {product.category === 'screens' && <Monitor className="w-8 h-8 text-gray-600" />}
              {product.category === 'keyboards' && <Keyboard className="w-8 h-8 text-gray-600" />}
              {product.category === 'motherboards' && <Cpu className="w-8 h-8 text-gray-600" />}
              {product.category === 'speakers' && <Volume2 className="w-8 h-8 text-gray-600" />}
              {product.category === 'tools' && <Wrench className="w-8 h-8 text-gray-600" />}
            </div>
            
            {/* Badges */}
            {isPreowned && (
              <Badge className="absolute top-2 left-2 bg-yellow-500 text-black text-xs">PREOWNED</Badge>
            )}
            {isFlashSale && (
              <Badge className="absolute top-2 right-2 bg-red-500 text-white text-xs">FLASH SALE</Badge>
            )}
            {chipType && (
              <Badge className="absolute bottom-2 right-2 bg-blue-600 text-white text-xs rounded-full w-8 h-8 flex items-center justify-center">
                {chipType}
              </Badge>
            )}
          </div>
          
          {/* Product Info */}
          <div className="p-4">
            <h3 className="font-medium text-gray-900 mb-2 text-sm leading-tight">{product.name}</h3>
            
            {product.storage && (
              <p className="text-xs text-gray-600 mb-2">{product.storage}</p>
            )}
            
            {product.compatibility && (
              <p className="text-xs text-gray-600 mb-2">{product.compatibility}</p>
            )}
            
            <div className="flex items-center justify-between mt-3">
              <span className="text-lg font-bold" style={{ color: '#1A3042' }}>{product.price}</span>
              <Button 
                size="sm" 
                className="text-white text-xs px-3 py-1"
                style={{ backgroundColor: '#1A3042' }}
                onClick={() => addToCart(product.id)}
              >
                Add to Cart
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="text-white py-16" style={{ backgroundColor: '#1A3042' }}>
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: '#F5F5DC' }}
          >
            Shop now
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl"
            style={{ color: '#F5F5DC' }}
          >
            New, refurbished, and repair parts for all Apple devices
          </motion.p>
        </div>
      </section>

      {/* Promotional Banners */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold mb-4" style={{ color: '#1A3042' }}>Brand New/As New</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Laptop className="w-8 h-8 text-gray-600" />
                </div>
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-8 h-8 text-gray-600" />
          </div>
        </div>
              <p className="text-gray-600 mb-4">Premium Apple devices in pristine condition with full warranty.</p>
              <button 
                className="text-sm font-medium hover:underline" 
                style={{ color: '#1A3042' }}
                onClick={() => handleReadMore("brand-new")}
              >
                Read More →
              </button>
          </motion.div>

              <motion.div
              initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm relative"
            >
              <Badge className="absolute top-4 right-4 bg-red-500 text-white">Save up to 40%</Badge>
              <h3 className="text-xl font-semibold mb-4" style={{ color: '#1A3042' }}>Preowned/Refurbished</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Laptop className="w-8 h-8 text-gray-600" />
                </div>
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Tablet className="w-8 h-8 text-gray-600" />
                    </div>
                  </div>
              <p className="text-gray-600 mb-4">Quality tested preowned devices at unbeatable prices.</p>
              <button 
                className="text-sm font-medium hover:underline" 
                style={{ color: '#1A3042' }}
                onClick={() => handleReadMore("preowned")}
              >
                Read More →
              </button>
              </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content with Sidebar */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex gap-8">
            {/* Filter Sidebar */}
            <div className="w-64 flex-shrink-0">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold" style={{ color: '#1A3042' }}>Filter by</h3>
                    {getActiveFilterCount() > 0 && (
                      <Badge variant="secondary" className="text-xs">
                        {getActiveFilterCount()}
                      </Badge>
                    )}
                  </div>
                  {getActiveFilterCount() > 0 && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={clearFilters}
                      className="text-xs px-2 py-1"
                    >
                      Clear All
                    </Button>
                  )}
                </div>
                
                <div className="space-y-4">
                  {/* Category Filter */}
                  <div>
                    <div 
                      className="flex items-center justify-between mb-2 cursor-pointer"
                      onClick={() => toggleFilter("category")}
                    >
                      <span className="text-sm font-medium" style={{ color: '#1A3042' }}>Category</span>
                      {expandedFilters.category ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                    {expandedFilters.category && (
                      <div className="space-y-2 ml-2">
                        <label className="flex items-center text-sm cursor-pointer">
                          <Checkbox 
                            checked={selectedCategories.includes("all")}
                            onCheckedChange={(checked) => handleCategoryChange("all", checked as boolean)}
                            className="mr-2"
                          />
                          All
                        </label>
                        <label className="flex items-center text-sm cursor-pointer">
                          <Checkbox 
                            checked={selectedCategories.includes("macbooks")}
                            onCheckedChange={(checked) => handleCategoryChange("macbooks", checked as boolean)}
                            className="mr-2"
                          />
                          MacBooks
                        </label>
                        <label className="flex items-center text-sm cursor-pointer">
                          <Checkbox 
                            checked={selectedCategories.includes("iphones")}
                            onCheckedChange={(checked) => handleCategoryChange("iphones", checked as boolean)}
                            className="mr-2"
                          />
                          iPhones
                        </label>
                        <label className="flex items-center text-sm cursor-pointer">
                          <Checkbox 
                            checked={selectedCategories.includes("ipads")}
                            onCheckedChange={(checked) => handleCategoryChange("ipads", checked as boolean)}
                            className="mr-2"
                          />
                          iPads
                        </label>
                        <label className="flex items-center text-sm cursor-pointer">
                          <Checkbox 
                            checked={selectedCategories.includes("accessories")}
                            onCheckedChange={(checked) => handleCategoryChange("accessories", checked as boolean)}
                            className="mr-2"
                          />
                          Accessories
                        </label>
                        <label className="flex items-center text-sm cursor-pointer">
                          <Checkbox 
                            checked={selectedCategories.includes("batteries")}
                            onCheckedChange={(checked) => handleCategoryChange("batteries", checked as boolean)}
                            className="mr-2"
                          />
                          Batteries
                        </label>
                        <label className="flex items-center text-sm cursor-pointer">
                          <Checkbox 
                            checked={selectedCategories.includes("screens")}
                            onCheckedChange={(checked) => handleCategoryChange("screens", checked as boolean)}
                            className="mr-2"
                          />
                          Screens
                        </label>
                        <label className="flex items-center text-sm cursor-pointer">
                          <Checkbox 
                            checked={selectedCategories.includes("keyboards")}
                            onCheckedChange={(checked) => handleCategoryChange("keyboards", checked as boolean)}
                            className="mr-2"
                          />
                          Keyboards
                        </label>
                        <label className="flex items-center text-sm cursor-pointer">
                          <Checkbox 
                            checked={selectedCategories.includes("motherboards")}
                            onCheckedChange={(checked) => handleCategoryChange("motherboards", checked as boolean)}
                            className="mr-2"
                          />
                          Motherboards
                        </label>
                        <label className="flex items-center text-sm cursor-pointer">
                          <Checkbox 
                            checked={selectedCategories.includes("speakers")}
                            onCheckedChange={(checked) => handleCategoryChange("speakers", checked as boolean)}
                            className="mr-2"
                          />
                          Speakers
                        </label>
                        <label className="flex items-center text-sm cursor-pointer">
                          <Checkbox 
                            checked={selectedCategories.includes("tools")}
                            onCheckedChange={(checked) => handleCategoryChange("tools", checked as boolean)}
                            className="mr-2"
                          />
                          Tools
                        </label>
                            </div>
                    )}
                  </div>

                  {/* Price Filter */}
                  <div>
                    <div 
                      className="flex items-center justify-between mb-2 cursor-pointer"
                      onClick={() => toggleFilter("price")}
                    >
                      <span className="text-sm font-medium" style={{ color: '#1A3042' }}>Price</span>
                      {expandedFilters.price ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                    {expandedFilters.price && (
                      <div className="ml-2">
                        <p className="text-xs text-gray-500">Contact us for pricing</p>
                      </div>
                    )}
                  </div>

                  {/* Color Filter */}
                  <div>
                    <div 
                      className="flex items-center justify-between mb-2 cursor-pointer"
                      onClick={() => toggleFilter("color")}
                    >
                      <span className="text-sm font-medium" style={{ color: '#1A3042' }}>Color</span>
                      {expandedFilters.color ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                    {expandedFilters.color && (
                      <div className="ml-2">
                        <p className="text-xs text-gray-500">Available in various colors</p>
                      </div>
                    )}
                  </div>

                  {/* Custom Filter */}
                  <div>
                    <div 
                      className="flex items-center justify-between mb-2 cursor-pointer"
                      onClick={() => toggleFilter("custom")}
                    >
                      <span className="text-sm font-medium" style={{ color: '#1A3042' }}>Custom Filter</span>
                      {expandedFilters.custom ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                    {expandedFilters.custom && (
                      <div className="ml-2">
                        <p className="text-xs text-gray-500">Additional filters coming soon</p>
                  </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold" style={{ color: '#1A3042' }}>All Products</h2>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Search Bar */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Search products, parts, or model numbers..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              {/* Unified Product Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard 
                    key={product.id}
                    product={product} 
                    isPreowned={index % 3 === 0}
                    isFlashSale={index % 5 === 0}
                    chipType={(product as any).chip || null}
                  />
                ))}
              </div>
              
              {/* Load More Button */}
              {visibleProducts < allProducts.length && (
                <div className="text-center mt-8">
                  <Button 
                    variant="outline" 
                    className="border-gray-300 text-gray-700 hover:bg-gray-50"
                    onClick={loadMore}
                  >
                    Load More
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
              <Button
                size="lg"
                className="text-white hover:bg-gray-100"
                style={{ backgroundColor: '#F5F5DC', color: '#1A3042' }}
              >
                <Phone className="w-5 h-5 mr-2" />
                Call +977 9841398813
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white"
                style={{ borderColor: '#F5F5DC', color: '#F5F5DC' }}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Shop;