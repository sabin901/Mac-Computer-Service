import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, CheckCircle2, Upload } from "lucide-react";

const bookingSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  city: z.string(),
  device: z.string().min(2, "Please specify your device"),
  issue: z.string().min(20, "Please describe the issue in detail (at least 20 characters)"),
  preferredDate: z.string(),
  serviceType: z.enum(["walkin", "pickup"]),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must agree to the privacy policy",
  }),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const BookService = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      city: "Kathmandu",
      device: "",
      issue: "",
      preferredDate: "",
      serviceType: "walkin",
      consent: false,
    },
  });

  const onSubmit = (data: BookingFormData) => {
    console.log("Booking submitted:", data);
    setSubmitted(true);
    toast.success("Booking submitted successfully!");
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center py-16 px-4">
          <Card className="max-w-2xl w-full">
            <CardContent className="p-8 md:p-12 text-center space-y-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-8 w-8 text-primary" />
              </div>
              <div className="space-y-3">
                <h2 className="text-3xl font-bold">Booking Confirmed!</h2>
                <p className="text-lg text-muted-foreground">
                  Ticket #MCS{Math.floor(Math.random() * 10000)}
                </p>
              </div>
              <div className="bg-muted/50 rounded-lg p-6 space-y-3 text-left">
                <h3 className="font-semibold">Before Your Visit:</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <span>•</span>
                    <span>Backup all your important data</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span>•</span>
                    <span>Turn off "Find My" (Settings → Your Name → Find My)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span>•</span>
                    <span>Bring proof of purchase if under warranty</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span>•</span>
                    <span>Remove cases, straps, or screen protectors</span>
                  </li>
                </ul>
              </div>
              <p className="text-sm text-muted-foreground">
                We'll contact you within 2 hours to confirm your appointment and provide next steps.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button asChild>
                  <a href="/">Return Home</a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://wa.me/9779800000000" target="_blank" rel="noopener noreferrer">
                    WhatsApp Us
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="py-12 flex-1">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Book Your Repair Service</h1>
              <p className="text-lg text-muted-foreground">
                Fill out the form below and we'll get back to you within 2 hours
              </p>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-center mb-12">
              <div className="flex items-center space-x-4">
                {[1, 2, 3].map((num) => (
                  <div key={num} className="flex items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                        step >= num
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {num}
                    </div>
                    {num < 3 && (
                      <div
                        className={`w-12 h-1 mx-2 transition-colors ${
                          step > num ? "bg-primary" : "bg-muted"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <Card>
              <CardHeader>
                <CardTitle>
                  {step === 1 && "Device Information"}
                  {step === 2 && "Contact Details"}
                  {step === 3 && "Service Preference"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Step 1: Device Info */}
                    {step === 1 && (
                      <div className="space-y-6">
                        <FormField
                          control={form.control}
                          name="device"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Device Model</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g., iPhone 14 Pro, MacBook Air M2" {...field} />
                              </FormControl>
                              <FormDescription>
                                Enter your device model as accurately as possible
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="issue"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Describe the Issue</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Please describe the problem in detail..."
                                  className="min-h-[120px]"
                                  {...field}
                                />
                              </FormControl>
                              <FormDescription>
                                Include when it started and any error messages
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="space-y-2">
                          <Label>Upload Photo (Optional)</Label>
                          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">
                              Click to upload or drag and drop
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              JPG or PNG (max 5MB)
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 2: Contact */}
                    {step === 2 && (
                      <div className="space-y-6">
                        <FormField
                          control={form.control}
                          name="fullName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="john@example.com" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone / WhatsApp</FormLabel>
                              <FormControl>
                                <Input placeholder="+977 98XXXXXXXX" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="city"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>City</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select city" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Kathmandu">Kathmandu</SelectItem>
                                  <SelectItem value="Lalitpur">Lalitpur</SelectItem>
                                  <SelectItem value="Bhaktapur">Bhaktapur</SelectItem>
                                  <SelectItem value="Pokhara">Pokhara</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}

                    {/* Step 3: Service Preference */}
                    {step === 3 && (
                      <div className="space-y-6">
                        <FormField
                          control={form.control}
                          name="preferredDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Preferred Date & Time</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Input type="datetime-local" {...field} />
                                  <Calendar className="absolute right-3 top-3 h-5 w-5 text-muted-foreground pointer-events-none" />
                                </div>
                              </FormControl>
                              <FormDescription>
                                We'll do our best to accommodate your preference
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="serviceType"
                          render={({ field }) => (
                            <FormItem className="space-y-3">
                              <FormLabel>Service Type</FormLabel>
                              <FormControl>
                                <RadioGroup
                                  onValueChange={field.onChange}
                                  defaultValue={field.value}
                                  className="space-y-3"
                                >
                                  <div className="flex items-start space-x-3 p-4 border border-border rounded-lg hover:border-primary transition-colors cursor-pointer">
                                    <RadioGroupItem value="walkin" id="walkin" className="mt-1" />
                                    <Label htmlFor="walkin" className="cursor-pointer flex-1">
                                      <div className="font-medium mb-1">Walk-in Service</div>
                                      <div className="text-sm text-muted-foreground">
                                        Visit our service center in Kathmandu
                                      </div>
                                    </Label>
                                  </div>
                                  <div className="flex items-start space-x-3 p-4 border border-border rounded-lg hover:border-primary transition-colors cursor-pointer">
                                    <RadioGroupItem value="pickup" id="pickup" className="mt-1" />
                                    <Label htmlFor="pickup" className="cursor-pointer flex-1">
                                      <div className="font-medium mb-1">Free Pickup & Return</div>
                                      <div className="text-sm text-muted-foreground">
                                        We'll collect and return your device (Kathmandu Valley)
                                      </div>
                                    </Label>
                                  </div>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="consent"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value}
                                  onCheckedChange={field.onChange}
                                />
                              </FormControl>
                              <div className="space-y-1 leading-none">
                                <FormLabel className="text-sm font-normal">
                                  I agree to the{" "}
                                  <a href="/privacy" className="text-primary hover:underline">
                                    Privacy Policy
                                  </a>{" "}
                                  and{" "}
                                  <a href="/terms" className="text-primary hover:underline">
                                    Terms of Service
                                  </a>
                                </FormLabel>
                                <FormMessage />
                              </div>
                            </FormItem>
                          )}
                        />
                      </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between pt-6">
                      {step > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setStep(step - 1)}
                        >
                          Previous
                        </Button>
                      )}
                      {step < 3 ? (
                        <Button
                          type="button"
                          onClick={() => setStep(step + 1)}
                          className="ml-auto"
                        >
                          Next
                        </Button>
                      ) : (
                        <Button type="submit" className="ml-auto">
                          Submit Booking
                        </Button>
                      )}
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Quick Contact */}
            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground mb-3">
                Need immediate assistance?
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button variant="outline" size="sm" asChild>
                  <a href="tel:+9779841398813">Call: +977 9841398813</a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://wa.me/9779800000000" target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookService;
