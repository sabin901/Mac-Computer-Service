import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { 
  BookingRequest, 
  BookingStatus, 
  AppointmentSlot, 
  RepairQuote,
  Customer,
  DeviceModel,
  RepairService
} from '@/types/repair';
import repairService from '@/services/repairService';

// State interface
interface RepairState {
  // Booking state
  currentBooking: Partial<BookingRequest> | null;
  bookings: BookingRequest[];
  appointmentSlots: AppointmentSlot[];
  selectedDate: string;
  selectedTime: string;
  
  // Customer state
  currentCustomer: Customer | null;
  customers: Customer[];
  
  // UI state
  loading: boolean;
  error: string | null;
  success: string | null;
  
  // Quote state
  currentQuote: RepairQuote | null;
  
  // Device state
  selectedDevice: DeviceModel | null;
  selectedService: RepairService | null;
}

// Action types
type RepairAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_SUCCESS'; payload: string | null }
  | { type: 'SET_CURRENT_BOOKING'; payload: Partial<BookingRequest> | null }
  | { type: 'SET_BOOKINGS'; payload: BookingRequest[] }
  | { type: 'ADD_BOOKING'; payload: BookingRequest }
  | { type: 'UPDATE_BOOKING_STATUS'; payload: { id: string; status: BookingStatus } }
  | { type: 'SET_APPOINTMENT_SLOTS'; payload: AppointmentSlot[] }
  | { type: 'SET_SELECTED_DATE'; payload: string }
  | { type: 'SET_SELECTED_TIME'; payload: string }
  | { type: 'SET_CURRENT_CUSTOMER'; payload: Customer | null }
  | { type: 'SET_CUSTOMERS'; payload: Customer[] }
  | { type: 'ADD_CUSTOMER'; payload: Customer }
  | { type: 'SET_CURRENT_QUOTE'; payload: RepairQuote | null }
  | { type: 'SET_SELECTED_DEVICE'; payload: DeviceModel | null }
  | { type: 'SET_SELECTED_SERVICE'; payload: RepairService | null }
  | { type: 'CLEAR_STATE' };

// Initial state
const initialState: RepairState = {
  currentBooking: null,
  bookings: [],
  appointmentSlots: [],
  selectedDate: '',
  selectedTime: '',
  currentCustomer: null,
  customers: [],
  loading: false,
  error: null,
  success: null,
  currentQuote: null,
  selectedDevice: null,
  selectedService: null,
};

// Reducer
function repairReducer(state: RepairState, action: RepairAction): RepairState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'SET_SUCCESS':
      return { ...state, success: action.payload, loading: false };
    
    case 'SET_CURRENT_BOOKING':
      return { ...state, currentBooking: action.payload };
    
    case 'SET_BOOKINGS':
      return { ...state, bookings: action.payload };
    
    case 'ADD_BOOKING':
      return { ...state, bookings: [...state.bookings, action.payload] };
    
    case 'UPDATE_BOOKING_STATUS':
      return {
        ...state,
        bookings: state.bookings.map(booking =>
          booking.id === action.payload.id
            ? { ...booking, status: action.payload.status }
            : booking
        )
      };
    
    case 'SET_APPOINTMENT_SLOTS':
      return { ...state, appointmentSlots: action.payload };
    
    case 'SET_SELECTED_DATE':
      return { ...state, selectedDate: action.payload, selectedTime: '' };
    
    case 'SET_SELECTED_TIME':
      return { ...state, selectedTime: action.payload };
    
    case 'SET_CURRENT_CUSTOMER':
      return { ...state, currentCustomer: action.payload };
    
    case 'SET_CUSTOMERS':
      return { ...state, customers: action.payload };
    
    case 'ADD_CUSTOMER':
      return { ...state, customers: [...state.customers, action.payload] };
    
    case 'SET_CURRENT_QUOTE':
      return { ...state, currentQuote: action.payload };
    
    case 'SET_SELECTED_DEVICE':
      return { ...state, selectedDevice: action.payload };
    
    case 'SET_SELECTED_SERVICE':
      return { ...state, selectedService: action.payload };
    
    case 'CLEAR_STATE':
      return {
        ...initialState,
        bookings: state.bookings,
        customers: state.customers,
      };
    
    default:
      return state;
  }
}

// Context
interface RepairContextType {
  state: RepairState;
  dispatch: React.Dispatch<RepairAction>;
  
  // Booking actions
  createBooking: (bookingData: Omit<BookingRequest, 'id' | 'createdAt' | 'status'>) => Promise<BookingRequest>;
  updateBooking: (bookingId: string, status: BookingStatus) => Promise<boolean>;
  loadBookings: () => Promise<void>;
  
  // Customer actions
  createCustomer: (customerData: Omit<Customer, 'id' | 'createdAt' | 'totalBookings'>) => Promise<Customer>;
  loadCustomers: () => Promise<void>;
  
  // Appointment actions
  loadAppointmentSlots: (month?: number, year?: number) => Promise<void>;
  selectAppointment: (date: string, time: string) => void;
  
  // Quote actions
  generateQuote: (deviceModel: string, repairIssue: string, serviceType?: string) => Promise<RepairQuote>;
  
  // Device actions
  selectDevice: (device: DeviceModel) => void;
  selectService: (service: RepairService) => void;
  
  // Utility actions
  clearError: () => void;
  clearSuccess: () => void;
  clearState: () => void;
}

const RepairContext = createContext<RepairContextType | undefined>(undefined);

// Provider component
interface RepairProviderProps {
  children: ReactNode;
}

export function RepairProvider({ children }: RepairProviderProps) {
  const [state, dispatch] = useReducer(repairReducer, initialState);

  // Load initial data
  useEffect(() => {
    loadBookings();
    loadCustomers();
    loadAppointmentSlots();
  }, []);

  // Booking actions
  const createBooking = async (bookingData: Omit<BookingRequest, 'id' | 'createdAt' | 'status'>): Promise<BookingRequest> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });

      const booking = repairService.createBooking(bookingData);
      dispatch({ type: 'ADD_BOOKING', payload: booking });
      dispatch({ type: 'SET_SUCCESS', payload: 'Booking created successfully!' });
      
      return booking;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create booking';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      throw error;
    }
  };

  const updateBooking = async (bookingId: string, status: BookingStatus): Promise<boolean> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const success = repairService.updateBookingStatus(bookingId, status);
      if (success) {
        dispatch({ type: 'UPDATE_BOOKING_STATUS', payload: { id: bookingId, status } });
        dispatch({ type: 'SET_SUCCESS', payload: 'Booking updated successfully!' });
      }
      
      return success;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update booking';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return false;
    }
  };

  const loadBookings = async (): Promise<void> => {
    try {
      const bookings = repairService.getBookings();
      dispatch({ type: 'SET_BOOKINGS', payload: bookings });
    } catch (error) {
      console.error('Failed to load bookings:', error);
    }
  };

  // Customer actions
  const createCustomer = async (customerData: Omit<Customer, 'id' | 'createdAt' | 'totalBookings'>): Promise<Customer> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const customer = repairService.createCustomer(customerData);
      dispatch({ type: 'ADD_CUSTOMER', payload: customer });
      dispatch({ type: 'SET_CURRENT_CUSTOMER', payload: customer });
      dispatch({ type: 'SET_SUCCESS', payload: 'Customer created successfully!' });
      
      return customer;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create customer';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      throw error;
    }
  };

  const loadCustomers = async (): Promise<void> => {
    try {
      const customers = repairService.getCustomers();
      dispatch({ type: 'SET_CUSTOMERS', payload: customers });
    } catch (error) {
      console.error('Failed to load customers:', error);
    }
  };

  // Appointment actions
  const loadAppointmentSlots = async (month?: number, year?: number): Promise<void> => {
    try {
      const slots = repairService.generateAppointmentSlots(month, year);
      dispatch({ type: 'SET_APPOINTMENT_SLOTS', payload: slots });
    } catch (error) {
      console.error('Failed to load appointment slots:', error);
    }
  };

  const selectAppointment = (date: string, time: string): void => {
    dispatch({ type: 'SET_SELECTED_DATE', payload: date });
    dispatch({ type: 'SET_SELECTED_TIME', payload: time });
  };

  // Quote actions
  const generateQuote = async (deviceModel: string, repairIssue: string, serviceType: string = 'standard'): Promise<RepairQuote> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const quote = repairService.generateQuote(deviceModel, repairIssue, serviceType);
      dispatch({ type: 'SET_CURRENT_QUOTE', payload: quote });
      
      return quote;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate quote';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      throw error;
    }
  };

  // Device actions
  const selectDevice = (device: DeviceModel): void => {
    dispatch({ type: 'SET_SELECTED_DEVICE', payload: device });
  };

  const selectService = (service: RepairService): void => {
    dispatch({ type: 'SET_SELECTED_SERVICE', payload: service });
  };

  // Utility actions
  const clearError = (): void => {
    dispatch({ type: 'SET_ERROR', payload: null });
  };

  const clearSuccess = (): void => {
    dispatch({ type: 'SET_SUCCESS', payload: null });
  };

  const clearState = (): void => {
    dispatch({ type: 'CLEAR_STATE' });
  };

  const contextValue: RepairContextType = {
    state,
    dispatch,
    createBooking,
    updateBooking,
    loadBookings,
    createCustomer,
    loadCustomers,
    loadAppointmentSlots,
    selectAppointment,
    generateQuote,
    selectDevice,
    selectService,
    clearError,
    clearSuccess,
    clearState,
  };

  return (
    <RepairContext.Provider value={contextValue}>
      {children}
    </RepairContext.Provider>
  );
}

// Hook to use the repair context
export function useRepair() {
  const context = useContext(RepairContext);
  if (context === undefined) {
    throw new Error('useRepair must be used within a RepairProvider');
  }
  return context;
}

export default RepairContext;
