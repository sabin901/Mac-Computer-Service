import { 
  Device, 
  DeviceCategory, 
  RepairIssue, 
  RepairService, 
  DeviceModel, 
  AppointmentSlot, 
  BookingRequest, 
  BookingStatus,
  RepairQuote,
  Customer,
  RepairHistory
} from '@/types/repair';

// Mock data for development - in production this would come from an API
class RepairService {
  private storageKey = 'mac-computer-service-data';

  // Device Categories
  getDeviceCategories(): DeviceCategory[] {
    return [
      { id: 'iphone', name: 'iPhone', icon: '📱', description: 'iPhone Repair Services' },
      { id: 'ipad', name: 'iPad', icon: '📱', description: 'iPad Repair Services' },
      { id: 'macbook', name: 'MacBook', icon: '💻', description: 'MacBook Repair Services' },
      { id: 'imac', name: 'iMac', icon: '🖥️', description: 'iMac Repair Services' },
      { id: 'watch', name: 'Apple Watch', icon: '⌚', description: 'Apple Watch Repair Services' },
      { id: 'laptop', name: 'Laptop', icon: '💻', description: 'General Laptop Repair Services' }
    ];
  }

  // Repair Issues
  getRepairIssues(): RepairIssue[] {
    return [
      { id: 'screen', name: 'Screen/LCD Replacement', icon: '📱', description: 'Replace cracked or damaged screen', category: 'display' },
      { id: 'battery', name: 'Battery Replacement', icon: '🔋', description: 'Replace worn battery', category: 'power' },
      { id: 'camera', name: 'Camera Replacement', icon: '📷', description: 'Fix camera issues', category: 'camera' },
      { id: 'housing', name: 'Rear Glass Cover/Housing', icon: '🛡️', description: 'Replace cracked back glass', category: 'housing' },
      { id: 'motherboard', name: 'Motherboard Repair', icon: '🔧', description: 'Component-level motherboard repair', category: 'internal' },
      { id: 'charging', name: 'Charging Port Repair', icon: '⚡', description: 'Fix charging port issues', category: 'power' },
      { id: 'speaker', name: 'Speaker/Microphone', icon: '🔊', description: 'Fix audio issues', category: 'audio' },
      { id: 'water', name: 'Water Damage Repair', icon: '💧', description: 'Water damage restoration', category: 'damage' }
    ];
  }

  // iPhone Models
  getIPhoneModels(): DeviceModel[] {
    return [
      // iPhone 16 Series
      { id: '16-pro-max', name: 'iPhone 16 Pro Max', image: '/images/herobar/iPhone 16 Pro Max.jpg', category: 'iphone', basePrice: 300, link: '/repairs/iphone/16-pro-max' },
      { id: '16-pro', name: 'iPhone 16 Pro', image: '/images/herobar/iPhone 16 Pro .jpg', category: 'iphone', basePrice: 280, link: '/repairs/iphone/16-pro' },
      { id: '16-plus', name: 'iPhone 16 Plus', image: '/images/herobar/iPhone 16 Pro .jpg', category: 'iphone', basePrice: 250, link: '/repairs/iphone/16-plus' },
      { id: '16', name: 'iPhone 16', image: '/images/herobar/iPhone 16 Pro .jpg', category: 'iphone', basePrice: 220, link: '/repairs/iphone/16' },
      
      // iPhone 15 Series
      { id: '15-pro-max', name: 'iPhone 15 Pro Max', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 280, link: '/repairs/iphone/15-pro-max' },
      { id: '15-pro', name: 'iPhone 15 Pro', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 260, link: '/repairs/iphone/15-pro' },
      { id: '15-plus', name: 'iPhone 15 Plus', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 240, link: '/repairs/iphone/15-plus' },
      { id: '15', name: 'iPhone 15', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 200, link: '/repairs/iphone/15' },
      
      // iPhone 14 Series
      { id: '14-pro-max', name: 'iPhone 14 Pro Max', image: '/images/herobar/iphone 14 pro max.jpg', category: 'iphone', basePrice: 250, link: '/repairs/iphone/14-pro-max' },
      { id: '14-pro', name: 'iPhone 14 Pro', image: '/images/herobar/iphone 14 pro max.jpg', category: 'iphone', basePrice: 230, link: '/repairs/iphone/14-pro' },
      { id: '14-plus', name: 'iPhone 14 Plus', image: '/images/herobar/iphone 14 pro max.jpg', category: 'iphone', basePrice: 210, link: '/repairs/iphone/14-plus' },
      { id: '14', name: 'iPhone 14', image: '/images/herobar/iphone 14 pro max.jpg', category: 'iphone', basePrice: 180, link: '/repairs/iphone/14' },
      
      // iPhone 13 Series
      { id: '13-pro-max', name: 'iPhone 13 Pro Max', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 220, link: '/repairs/iphone/13-pro-max' },
      { id: '13-pro', name: 'iPhone 13 Pro', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 200, link: '/repairs/iphone/13-pro' },
      { id: '13', name: 'iPhone 13', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 170, link: '/repairs/iphone/13' },
      { id: '13-mini', name: 'iPhone 13 mini', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 150, link: '/repairs/iphone/13-mini' },
      
      // iPhone 12 Series
      { id: '12-pro-max', name: 'iPhone 12 Pro Max', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 200, link: '/repairs/iphone/12-pro-max' },
      { id: '12-pro', name: 'iPhone 12 Pro', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 180, link: '/repairs/iphone/12-pro' },
      { id: '12', name: 'iPhone 12', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 150, link: '/repairs/iphone/12' },
      { id: '12-mini', name: 'iPhone 12 mini', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 130, link: '/repairs/iphone/12-mini' },
      
      // iPhone 11 Series
      { id: '11-pro-max', name: 'iPhone 11 Pro Max', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 180, link: '/repairs/iphone/11-pro-max' },
      { id: '11-pro', name: 'iPhone 11 Pro', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 160, link: '/repairs/iphone/11-pro' },
      { id: '11', name: 'iPhone 11', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 130, link: '/repairs/iphone/11' },
      
      // iPhone X Series
      { id: 'xs-max', name: 'iPhone XS Max', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 160, link: '/repairs/iphone/xs-max' },
      { id: 'xs', name: 'iPhone XS', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 140, link: '/repairs/iphone/xs' },
      { id: 'xr', name: 'iPhone XR', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 120, link: '/repairs/iphone/xr' },
      { id: 'x', name: 'iPhone X', image: '/images/herobar/iPhone 17 Pro.jpg', category: 'iphone', basePrice: 110, link: '/repairs/iphone/x' }
    ];
  }

  // Get repair services for a specific device model
  getRepairServices(deviceModel: string): RepairService[] {
    const model = this.getIPhoneModels().find(m => m.id === deviceModel);
    if (!model) return [];

    return [
      {
        id: 'screen',
        name: 'Screen/LCD Replacement',
        description: 'Replace cracked or damaged screen with genuine parts',
        duration: '45-120 minutes',
        prices: {
          standard: model.basePrice,
          premium: model.basePrice + 50,
          original: 'N/A'
        },
        deviceModel: model.id,
        issueType: 'screen'
      },
      {
        id: 'battery',
        name: 'Battery Replacement',
        description: 'Replace worn battery with new genuine battery',
        duration: '30-60 minutes',
        prices: {
          standard: 80,
          premium: 100,
          original: 120
        },
        deviceModel: model.id,
        issueType: 'battery'
      },
      {
        id: 'camera',
        name: 'Camera Replacement',
        description: 'Fix camera issues with component replacement',
        duration: '60-90 minutes',
        prices: {
          standard: 150,
          premium: 180,
          original: 220
        },
        deviceModel: model.id,
        issueType: 'camera'
      },
      {
        id: 'housing',
        name: 'Rear Glass Cover/Housing',
        description: 'Replace cracked back glass or housing',
        duration: '60-120 minutes',
        prices: {
          standard: 120,
          premium: 150,
          original: 180
        },
        deviceModel: model.id,
        issueType: 'housing'
      },
      {
        id: 'motherboard',
        name: 'Motherboard Repair',
        description: 'Component-level motherboard repair and replacement',
        duration: '2-4 hours',
        prices: {
          standard: 200,
          premium: 250,
          original: 300
        },
        deviceModel: model.id,
        issueType: 'motherboard'
      }
    ];
  }

  // Generate available appointment slots
  generateAppointmentSlots(month: number = new Date().getMonth(), year: number = new Date().getFullYear()): AppointmentSlot[] {
    const slots: AppointmentSlot[] = [];
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const timeSlots = [
      '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
      '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
      '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'
    ];

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      const isPast = date < new Date();
      
      if (!isPast && !isWeekend) {
        timeSlots.forEach(time => {
          slots.push({
            id: `${year}-${month + 1}-${day}-${time}`,
            date: `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
            time,
            available: Math.random() > 0.3, // Mock availability
            booked: false
          });
        });
      }
    }

    return slots;
  }

  // Booking Management
  createBooking(bookingData: Omit<BookingRequest, 'id' | 'createdAt' | 'status'>): BookingRequest {
    const booking: BookingRequest = {
      ...bookingData,
      id: `booking-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: BookingStatus.PENDING
    };

    // Save to localStorage
    const existingBookings = this.getBookings();
    existingBookings.push(booking);
    localStorage.setItem(`${this.storageKey}-bookings`, JSON.stringify(existingBookings));

    return booking;
  }

  getBookings(): BookingRequest[] {
    const stored = localStorage.getItem(`${this.storageKey}-bookings`);
    return stored ? JSON.parse(stored) : [];
  }

  updateBookingStatus(bookingId: string, status: BookingStatus): boolean {
    const bookings = this.getBookings();
    const bookingIndex = bookings.findIndex(b => b.id === bookingId);
    
    if (bookingIndex !== -1) {
      bookings[bookingIndex].status = status;
      localStorage.setItem(`${this.storageKey}-bookings`, JSON.stringify(bookings));
      return true;
    }
    
    return false;
  }

  // Customer Management
  createCustomer(customerData: Omit<Customer, 'id' | 'createdAt' | 'totalBookings'>): Customer {
    const customer: Customer = {
      ...customerData,
      id: `customer-${Date.now()}`,
      createdAt: new Date().toISOString(),
      totalBookings: 0
    };

    const existingCustomers = this.getCustomers();
    existingCustomers.push(customer);
    localStorage.setItem(`${this.storageKey}-customers`, JSON.stringify(existingCustomers));

    return customer;
  }

  getCustomers(): Customer[] {
    const stored = localStorage.getItem(`${this.storageKey}-customers`);
    return stored ? JSON.parse(stored) : [];
  }

  // Quote Generation
  generateQuote(deviceModel: string, repairIssue: string, serviceType: string = 'standard'): RepairQuote {
    const model = this.getIPhoneModels().find(m => m.id === deviceModel);
    const service = this.getRepairServices(deviceModel).find(s => s.issueType === repairIssue);
    
    if (!model || !service) {
      throw new Error('Invalid device model or repair issue');
    }

    const price = serviceType === 'premium' ? service.prices.premium : service.prices.standard;
    
    return {
      id: `quote-${Date.now()}`,
      deviceModel: model.name,
      repairIssue: service.name,
      serviceType,
      estimatedPrice: price,
      estimatedDuration: service.duration,
      partsRequired: this.getRequiredParts(repairIssue),
      warranty: '90 days'
    };
  }

  private getRequiredParts(repairIssue: string): string[] {
    const partsMap: Record<string, string[]> = {
      'screen': ['LCD Display', 'Touch Digitizer', 'Adhesive'],
      'battery': ['Battery', 'Adhesive Strips'],
      'camera': ['Camera Module', 'Flex Cable'],
      'housing': ['Rear Glass', 'Housing Frame', 'Adhesive'],
      'motherboard': ['Motherboard', 'Thermal Paste', 'Screws'],
      'charging': ['Charging Port', 'Flex Cable'],
      'speaker': ['Speaker Module', 'Microphone'],
      'water': ['Cleaning Solution', 'Replacement Parts (as needed)']
    };

    return partsMap[repairIssue] || ['Various Components'];
  }

  // Analytics and Reporting
  getBookingStats() {
    const bookings = this.getBookings();
    const customers = this.getCustomers();
    
    return {
      totalBookings: bookings.length,
      totalCustomers: customers.length,
      pendingBookings: bookings.filter(b => b.status === BookingStatus.PENDING).length,
      completedBookings: bookings.filter(b => b.status === BookingStatus.COMPLETED).length,
      totalRevenue: bookings
        .filter(b => b.status === BookingStatus.COMPLETED)
        .reduce((sum, b) => sum + b.estimatedPrice, 0)
    };
  }

  // Export/Import functionality
  exportData() {
    return {
      bookings: this.getBookings(),
      customers: this.getCustomers(),
      exportDate: new Date().toISOString()
    };
  }

  importData(data: any) {
    if (data.bookings) {
      localStorage.setItem(`${this.storageKey}-bookings`, JSON.stringify(data.bookings));
    }
    if (data.customers) {
      localStorage.setItem(`${this.storageKey}-customers`, JSON.stringify(data.customers));
    }
  }
}

// Create singleton instance
export const repairService = new RepairService();
export default repairService;
