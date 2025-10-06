import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RepairProvider } from "@/contexts/RepairContext";
import { CartProvider } from "@/contexts/CartContext";
import PerformanceMonitor from "@/components/PerformanceMonitor";
import Cart from "@/components/Cart";
import Index from "./pages/Index";
import Shop from "./pages/Shop";
import Repairs from "./pages/Repairs";
import RepairEntry from "./pages/RepairEntry";
import IPhoneRepair from "./pages/iPhoneRepair";
import IPhoneModelRepair from "./pages/IPhoneModelRepairNew";
import IPadRepair from "./pages/IPadRepair";
import IPadModelRepair from "./pages/IPadModelRepair";
import MacBookRepair from "./pages/MacBookRepair";
import MacBookModelRepair from "./pages/MacBookModelRepair";
import IMacRepair from "./pages/IMacRepair";
import IMacModelRepair from "./pages/IMacModelRepair";
import AppleWatchRepair from "./pages/AppleWatchRepair";
import AppleWatchModelRepair from "./pages/AppleWatchModelRepair";
import LaptopRepair from "./pages/LaptopRepair";
import LaptopModelRepair from "./pages/LaptopModelRepair";
import CalendarTest from "./pages/CalendarTest";
import BookingConfirmation from "./pages/BookingConfirmation";
import Services from "./pages/Services";
import RepairServices from "./pages/RepairServices";
import BookService from "./pages/BookService";
import BookingManagement from "./pages/BookingManagement";
import Community from "./pages/Community";
import About from "./pages/About";
import Business from "./pages/Business";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <RepairProvider>
        <CartProvider>
          <Toaster />
          <Sonner />
          <PerformanceMonitor />
          <Cart />
          <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/repairs" element={<RepairEntry />} />
            <Route path="/repairs/iphone" element={<IPhoneRepair />} />
            <Route path="/repairs/iphone/:model" element={<IPhoneModelRepair />} />
            <Route path="/repairs/ipad" element={<IPadRepair />} />
            <Route path="/repairs/ipad/:model" element={<IPadModelRepair />} />
            <Route path="/repairs/macbook" element={<MacBookRepair />} />
            <Route path="/repairs/macbook/:model" element={<MacBookModelRepair />} />
            <Route path="/repairs/imac" element={<IMacRepair />} />
            <Route path="/repairs/imac/:model" element={<IMacModelRepair />} />
            <Route path="/repairs/watch" element={<AppleWatchRepair />} />
            <Route path="/repairs/watch/:model" element={<AppleWatchModelRepair />} />
            <Route path="/repairs/laptop" element={<LaptopRepair />} />
            <Route path="/repairs/laptop/:brand" element={<LaptopModelRepair />} />
            <Route path="/calendar-test" element={<CalendarTest />} />
            <Route path="/booking-confirmation" element={<BookingConfirmation />} />
            <Route path="/services" element={<Services />} />
            <Route path="/repair-services" element={<RepairServices />} />
            <Route path="/book" element={<BookService />} />
            <Route path="/admin/bookings" element={<BookingManagement />} />
            <Route path="/community" element={<Community />} />
            <Route path="/about" element={<About />} />
            <Route path="/business" element={<Business />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        </CartProvider>
      </RepairProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
