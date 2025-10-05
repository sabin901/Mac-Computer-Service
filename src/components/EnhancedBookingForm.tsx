import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Calendar, Clock, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { useRepair } from '@/contexts/RepairContext';

interface EnhancedBookingFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const EnhancedBookingForm: React.FC<EnhancedBookingFormProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const { state, createBooking } = useRepair();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    deviceModel: '',
    repairIssue: '',
    additionalNotes: '',
    urgency: 'normal',
    preferredContact: 'phone',
    hasWarranty: 'unknown',
    previousRepair: 'no'
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const steps = [
    { number: 1, title: 'Personal Information', icon: User },
    { number: 2, title: 'Device Details', icon: MessageSquare },
    { number: 3, title: 'Service Preferences', icon: Calendar }
  ];

  const urgencyOptions = [
    { value: 'urgent', label: 'Urgent (Same day)', description: 'Need repair today' },
    { value: 'normal', label: 'Standard (1-2 days)', description: 'Normal turnaround time' },
    { value: 'flexible', label: 'Flexible (3-5 days)', description: 'Can wait for best service' }
  ];

  const contactOptions = [
    { value: 'phone', label: 'Phone Call', icon: Phone },
    { value: 'email', label: 'Email', icon: Mail },
    { value: 'whatsapp', label: 'WhatsApp', icon: MessageSquare }
  ];

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.customerName.trim()) {
        newErrors.customerName = 'Name is required';
      }
      if (!formData.customerEmail.trim()) {
        newErrors.customerEmail = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.customerEmail)) {
        newErrors.customerEmail = 'Please enter a valid email';
      }
      if (!formData.customerPhone.trim()) {
        newErrors.customerPhone = 'Phone number is required';
      } else if (!/^[0-9+\-\s()]+$/.test(formData.customerPhone)) {
        newErrors.customerPhone = 'Please enter a valid phone number';
      }
    }

    if (step === 2) {
      if (!formData.deviceModel.trim()) {
        newErrors.deviceModel = 'Device model is required';
      }
      if (!formData.repairIssue.trim()) {
        newErrors.repairIssue = 'Please describe the repair issue';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    try {
      const bookingData = {
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        customerPhone: formData.customerPhone,
        device: state.selectedDevice || 'Unknown',
        model: formData.deviceModel,
        issue: formData.repairIssue,
        date: state.selectedDate,
        time: state.selectedTime,
        notes: formData.additionalNotes,
        urgency: formData.urgency,
        preferredContact: formData.preferredContact,
        hasWarranty: formData.hasWarranty,
        previousRepair: formData.previousRepair
      };

      await createBooking(bookingData);
      onSuccess();
      onClose();
    } catch (error) {
      console.error('Booking submission failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Book Your Repair Service</h2>
              <p className="text-blue-100 mt-1">Step {currentStep} of 3</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-blue-600 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center mt-4 space-x-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;
              
              return (
                <div key={step.number} className="flex items-center">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                    ${isActive ? 'bg-white text-blue-600' : 
                      isCompleted ? 'bg-blue-500 text-white' : 
                      'bg-blue-400 text-white'}
                  `}>
                    {isCompleted ? '✓' : <Icon className="w-4 h-4" />}
                  </div>
                  <span className={`ml-2 text-sm ${isActive ? 'font-semibold' : ''}`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className="w-8 h-0.5 bg-blue-400 mx-2"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {currentStep === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Personal Information
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.customerName}
                  onChange={(e) => updateFormData('customerName', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.customerName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your full name"
                />
                {errors.customerName && (
                  <p className="text-red-500 text-sm mt-1">{errors.customerName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={formData.customerEmail}
                  onChange={(e) => updateFormData('customerEmail', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.customerEmail ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your email address"
                />
                {errors.customerEmail && (
                  <p className="text-red-500 text-sm mt-1">{errors.customerEmail}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={formData.customerPhone}
                  onChange={(e) => updateFormData('customerPhone', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.customerPhone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your phone number"
                />
                {errors.customerPhone && (
                  <p className="text-red-500 text-sm mt-1">{errors.customerPhone}</p>
                )}
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Device Details
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Device Model *
                </label>
                <input
                  type="text"
                  value={formData.deviceModel}
                  onChange={(e) => updateFormData('deviceModel', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.deviceModel ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., iPhone 14 Pro, MacBook Air M2"
                />
                {errors.deviceModel && (
                  <p className="text-red-500 text-sm mt-1">{errors.deviceModel}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What's wrong with your device? *
                </label>
                <textarea
                  value={formData.repairIssue}
                  onChange={(e) => updateFormData('repairIssue', e.target.value)}
                  rows={4}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.repairIssue ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Describe the issue in detail..."
                />
                {errors.repairIssue && (
                  <p className="text-red-500 text-sm mt-1">{errors.repairIssue}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Notes
                </label>
                <textarea
                  value={formData.additionalNotes}
                  onChange={(e) => updateFormData('additionalNotes', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Any additional information that might help..."
                />
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Service Preferences
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  How urgent is your repair?
                </label>
                <div className="space-y-2">
                  {urgencyOptions.map(option => (
                    <label key={option.value} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-blue-50">
                      <input
                        type="radio"
                        name="urgency"
                        value={option.value}
                        checked={formData.urgency === option.value}
                        onChange={(e) => updateFormData('urgency', e.target.value)}
                        className="mr-3 text-blue-600"
                      />
                      <div>
                        <div className="font-medium">{option.label}</div>
                        <div className="text-sm text-gray-600">{option.description}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Preferred Contact Method
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {contactOptions.map(option => {
                    const Icon = option.icon;
                    return (
                      <label key={option.value} className="flex flex-col items-center p-3 border rounded-lg cursor-pointer hover:bg-blue-50">
                        <input
                          type="radio"
                          name="preferredContact"
                          value={option.value}
                          checked={formData.preferredContact === option.value}
                          onChange={(e) => updateFormData('preferredContact', e.target.value)}
                          className="mb-2 text-blue-600"
                        />
                        <Icon className="w-5 h-5 mb-1 text-gray-600" />
                        <span className="text-sm font-medium">{option.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Has your device been repaired before?
                  </label>
                  <select
                    value={formData.previousRepair}
                    onChange={(e) => updateFormData('previousRepair', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="no">No, first time</option>
                    <option value="yes">Yes, previously repaired</option>
                    <option value="unknown">Not sure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Warranty Status
                  </label>
                  <select
                    value={formData.hasWarranty}
                    onChange={(e) => updateFormData('hasWarranty', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="unknown">Not sure</option>
                    <option value="yes">Under warranty</option>
                    <option value="no">Out of warranty</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <div className="flex items-center space-x-4">
            {state.selectedDate && state.selectedTime && (
              <div className="text-sm text-gray-600">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {state.selectedDate.toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {state.selectedTime}
                </div>
              </div>
            )}

            {currentStep < 3 ? (
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Booking...' : 'Book Appointment'}
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default EnhancedBookingForm;
