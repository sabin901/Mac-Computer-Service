import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { useRepair } from '@/contexts/RepairContext';
import { BookingRequest, BookingStatus } from '@/types/repair';

// Form validation schema
const bookingSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  customerEmail: z.string().email('Please enter a valid email address'),
  customerPhone: z.string().min(10, 'Phone number must be at least 10 digits'),
  deviceModel: z.string().min(1, 'Please select a device model'),
  repairIssue: z.string().min(1, 'Please select a repair issue'),
  repairService: z.string().min(1, 'Please select a repair service'),
  appointmentDate: z.string().min(1, 'Please select an appointment date'),
  appointmentTime: z.string().min(1, 'Please select an appointment time'),
  notes: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  deviceModel?: string;
  repairIssue?: string;
  repairService?: string;
  estimatedPrice?: number;
  onSuccess?: (booking: BookingRequest) => void;
  onCancel?: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({
  deviceModel = '',
  repairIssue = '',
  repairService = '',
  estimatedPrice = 0,
  onSuccess,
  onCancel
}) => {
  const { state, createBooking, createCustomer, clearError, clearSuccess } = useRepair();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      deviceModel,
      repairIssue,
      repairService,
      appointmentDate: state.selectedDate,
      appointmentTime: state.selectedTime,
    }
  });

  // Watch form values
  const watchedValues = watch();

  // Set form values when props change
  useEffect(() => {
    if (deviceModel) setValue('deviceModel', deviceModel);
    if (repairIssue) setValue('repairIssue', repairIssue);
    if (repairService) setValue('repairService', repairService);
    if (state.selectedDate) setValue('appointmentDate', state.selectedDate);
    if (state.selectedTime) setValue('appointmentTime', state.selectedTime);
  }, [deviceModel, repairIssue, repairService, state.selectedDate, state.selectedTime, setValue]);

  // Clear messages when component mounts
  useEffect(() => {
    clearError();
    clearSuccess();
  }, [clearError, clearSuccess]);

  const onSubmit = async (data: BookingFormData) => {
    try {
      setIsSubmitting(true);
      clearError();
      clearSuccess();

      // Create customer first
      const customer = await createCustomer({
        name: data.customerName,
        email: data.customerEmail,
        phone: data.customerPhone,
      });

      // Create booking
      const booking = await createBooking({
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        deviceModel: data.deviceModel,
        repairIssue: data.repairIssue,
        repairService: data.repairService,
        appointmentDate: data.appointmentDate,
        appointmentTime: data.appointmentTime,
        estimatedPrice,
        notes: data.notes,
      });

      // Reset form
      reset();
      setStep(1);

      // Call success callback
      if (onSuccess) {
        onSuccess(booking);
      }

    } catch (error) {
      console.error('Booking submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center text-[#1e3a5f]">
            Book Your Repair Service
          </CardTitle>
          <div className="flex justify-center mt-4">
            <div className="flex items-center space-x-4">
              {[1, 2, 3].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step >= stepNumber
                        ? 'bg-[#1e3a5f] text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {stepNumber}
                  </div>
                  {stepNumber < 3 && (
                    <div
                      className={`w-12 h-1 mx-2 ${
                        step > stepNumber ? 'bg-[#1e3a5f]' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Step 1: Customer Information */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h3 className="text-lg font-semibold text-[#1e3a5f] mb-4">
                  Customer Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="customerName">Full Name *</Label>
                    <Input
                      id="customerName"
                      {...register('customerName')}
                      placeholder="Enter your full name"
                      className={errors.customerName ? 'border-red-500' : ''}
                    />
                    {errors.customerName && (
                      <p className="text-red-500 text-sm mt-1">{errors.customerName.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="customerPhone">Phone Number *</Label>
                    <Input
                      id="customerPhone"
                      {...register('customerPhone')}
                      placeholder="+977 9841398813"
                      className={errors.customerPhone ? 'border-red-500' : ''}
                    />
                    {errors.customerPhone && (
                      <p className="text-red-500 text-sm mt-1">{errors.customerPhone.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="customerEmail">Email Address *</Label>
                  <Input
                    id="customerEmail"
                    type="email"
                    {...register('customerEmail')}
                    placeholder="your.email@example.com"
                    className={errors.customerEmail ? 'border-red-500' : ''}
                  />
                  {errors.customerEmail && (
                    <p className="text-red-500 text-sm mt-1">{errors.customerEmail.message}</p>
                  )}
                </div>
              </motion.div>
            )}

            {/* Step 2: Service Details */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h3 className="text-lg font-semibold text-[#1e3a5f] mb-4">
                  Service Details
                </h3>

                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Device:</span>
                    <span>{watchedValues.deviceModel || 'Not selected'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Issue:</span>
                    <span>{watchedValues.repairIssue || 'Not selected'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Service:</span>
                    <span>{watchedValues.repairService || 'Not selected'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Estimated Price:</span>
                    <span className="font-bold text-[#1e3a5f]">Call for price</span>
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    {...register('notes')}
                    placeholder="Any additional information about your device or repair needs..."
                    rows={3}
                  />
                </div>
              </motion.div>
            )}

            {/* Step 3: Appointment Confirmation */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h3 className="text-lg font-semibold text-[#1e3a5f] mb-4">
                  Confirm Your Appointment
                </h3>

                <div className="bg-blue-50 p-4 rounded-lg space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Date:</span>
                    <span>{watchedValues.appointmentDate ? formatDate(watchedValues.appointmentDate) : 'Not selected'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Time:</span>
                    <span>{watchedValues.appointmentTime || 'Not selected'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Service:</span>
                    <span>{watchedValues.repairService || 'Not selected'}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="font-bold">Total Price:</span>
                    <span className="font-bold text-[#1e3a5f] text-lg">Call for price</span>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                  <h4 className="font-medium text-yellow-800 mb-2">Important Notes:</h4>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• Please arrive 10 minutes before your scheduled time</li>
                    <li>• Bring your device and any accessories</li>
                    <li>• Free diagnostic will be performed before repair</li>
                    <li>• Payment is due upon completion of service</li>
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Error and Success Messages */}
            {state.error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{state.error}</AlertDescription>
              </Alert>
            )}

            {state.success && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">{state.success}</AlertDescription>
              </Alert>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <div>
                {step > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                    disabled={isSubmitting}
                  >
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex space-x-3">
                {onCancel && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                )}

                {step < 3 ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    disabled={isSubmitting}
                    className="bg-[#1e3a5f] hover:bg-[#152d47]"
                  >
                    Next
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#1e3a5f] hover:bg-[#152d47]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Booking...
                      </>
                    ) : (
                      'Confirm Booking'
                    )}
                  </Button>
                )}
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default BookingForm;
