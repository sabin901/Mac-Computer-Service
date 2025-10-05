// Repair System Types and Interfaces

export interface Device {
  id: string;
  name: string;
  category: DeviceCategory;
  image: string;
  description: string;
  link: string;
}

export interface DeviceCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface RepairIssue {
  id: string;
  name: string;
  icon: string;
  description: string;
  category: string;
}

export interface RepairService {
  id: string;
  name: string;
  description: string;
  duration: string;
  prices: {
    standard: number;
    premium: number;
    original: number | string;
  };
  deviceModel: string;
  issueType: string;
}

export interface DeviceModel {
  id: string;
  name: string;
  image: string;
  category: string;
  basePrice: number;
  link: string;
}

export interface AppointmentSlot {
  id: string;
  date: string;
  time: string;
  available: boolean;
  booked: boolean;
}

export interface BookingRequest {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deviceModel: string;
  repairIssue: string;
  repairService: string;
  appointmentDate: string;
  appointmentTime: string;
  estimatedPrice: number;
  status: BookingStatus;
  createdAt: string;
  notes?: string;
}

export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export interface RepairQuote {
  id: string;
  deviceModel: string;
  repairIssue: string;
  serviceType: string;
  estimatedPrice: number;
  estimatedDuration: string;
  partsRequired: string[];
  warranty: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  createdAt: string;
  totalBookings: number;
}

export interface RepairHistory {
  id: string;
  customerId: string;
  deviceModel: string;
  repairIssue: string;
  servicePerformed: string;
  price: number;
  completedAt: string;
  warrantyExpiry: string;
  status: string;
}
