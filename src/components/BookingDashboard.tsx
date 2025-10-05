import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  Search, 
  Filter,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { useRepair } from '@/contexts/RepairContext';
import { BookingRequest, BookingStatus } from '@/types/repair';

const BookingDashboard: React.FC = () => {
  const { state, updateBooking, loadBookings } = useRepair();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedBooking, setSelectedBooking] = useState<BookingRequest | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  // Filter bookings based on search and status
  const filteredBookings = state.bookings.filter(booking => {
    const matchesSearch = 
      booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.deviceModel.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Get status badge variant
  const getStatusBadge = (status: BookingStatus) => {
    switch (status) {
      case BookingStatus.PENDING:
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case BookingStatus.CONFIRMED:
        return <Badge variant="default" className="bg-blue-100 text-blue-800">Confirmed</Badge>;
      case BookingStatus.IN_PROGRESS:
        return <Badge variant="default" className="bg-orange-100 text-orange-800">In Progress</Badge>;
      case BookingStatus.COMPLETED:
        return <Badge variant="default" className="bg-green-100 text-green-800">Completed</Badge>;
      case BookingStatus.CANCELLED:
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  // Get status icon
  const getStatusIcon = (status: BookingStatus) => {
    switch (status) {
      case BookingStatus.PENDING:
        return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      case BookingStatus.CONFIRMED:
        return <CheckCircle className="h-4 w-4 text-blue-600" />;
      case BookingStatus.IN_PROGRESS:
        return <Loader2 className="h-4 w-4 text-orange-600 animate-spin" />;
      case BookingStatus.COMPLETED:
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case BookingStatus.CANCELLED:
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-600" />;
    }
  };

  // Handle status update
  const handleStatusUpdate = async (bookingId: string, newStatus: BookingStatus) => {
    try {
      setIsUpdating(true);
      await updateBooking(bookingId, newStatus);
    } catch (error) {
      console.error('Failed to update booking status:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Export bookings
  const exportBookings = () => {
    const dataStr = JSON.stringify(filteredBookings, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `bookings-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  // Get booking statistics
  const getStats = () => {
    const total = state.bookings.length;
    const pending = state.bookings.filter(b => b.status === BookingStatus.PENDING).length;
    const completed = state.bookings.filter(b => b.status === BookingStatus.COMPLETED).length;
    const totalRevenue = state.bookings
      .filter(b => b.status === BookingStatus.COMPLETED)
      .reduce((sum, b) => sum + b.estimatedPrice, 0);

    return { total, pending, completed, totalRevenue };
  };

  const stats = getStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#1e3a5f]">Booking Dashboard</h1>
          <p className="text-gray-600">Manage repair bookings and appointments</p>
        </div>
        <Button onClick={exportBookings} variant="outline" className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Export
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                <p className="text-2xl font-bold text-[#1e3a5f]">{stats.total}</p>
              </div>
              <Calendar className="h-8 w-8 text-[#1e3a5f]" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Revenue</p>
                <p className="text-2xl font-bold text-[#1e3a5f]">Call for price</p>
              </div>
              <div className="h-8 w-8 bg-[#1e3a5f] rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">$</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search bookings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="md:w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value={BookingStatus.PENDING}>Pending</SelectItem>
                  <SelectItem value={BookingStatus.CONFIRMED}>Confirmed</SelectItem>
                  <SelectItem value={BookingStatus.IN_PROGRESS}>In Progress</SelectItem>
                  <SelectItem value={BookingStatus.COMPLETED}>Completed</SelectItem>
                  <SelectItem value={BookingStatus.CANCELLED}>Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bookings Table */}
      <Card>
        <CardHeader>
          <CardTitle>Bookings ({filteredBookings.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredBookings.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No bookings found</p>
              </div>
            ) : (
              filteredBookings.map((booking) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {getStatusIcon(booking.status)}
                        <h3 className="font-semibold text-lg">{booking.customerName}</h3>
                        {getStatusBadge(booking.status)}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          <span>{booking.customerPhone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          <span>{booking.customerEmail}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(booking.appointmentDate)}</span>
                        </div>
                      </div>
                      
                      <div className="mt-2 text-sm">
                        <span className="font-medium">Device:</span> {booking.deviceModel} | 
                        <span className="font-medium ml-2">Service:</span> {booking.repairService} | 
                        <span className="font-medium ml-2">Price:</span> Call for price
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedBooking(booking)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      
                      {booking.status === BookingStatus.PENDING && (
                        <Select
                          onValueChange={(value) => handleStatusUpdate(booking.id, value as BookingStatus)}
                          disabled={isUpdating}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Update" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value={BookingStatus.CONFIRMED}>Confirm</SelectItem>
                            <SelectItem value={BookingStatus.CANCELLED}>Cancel</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                      
                      {booking.status === BookingStatus.CONFIRMED && (
                        <Select
                          onValueChange={(value) => handleStatusUpdate(booking.id, value as BookingStatus)}
                          disabled={isUpdating}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Update" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value={BookingStatus.IN_PROGRESS}>Start</SelectItem>
                            <SelectItem value={BookingStatus.CANCELLED}>Cancel</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                      
                      {booking.status === BookingStatus.IN_PROGRESS && (
                        <Select
                          onValueChange={(value) => handleStatusUpdate(booking.id, value as BookingStatus)}
                          disabled={isUpdating}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Update" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value={BookingStatus.COMPLETED}>Complete</SelectItem>
                            <SelectItem value={BookingStatus.CANCELLED}>Cancel</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Booking Details</CardTitle>
                <Button variant="outline" onClick={() => setSelectedBooking(null)}>
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-600">Customer</h4>
                  <p className="text-lg">{selectedBooking.customerName}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-600">Status</h4>
                  {getStatusBadge(selectedBooking.status)}
                </div>
                <div>
                  <h4 className="font-medium text-gray-600">Phone</h4>
                  <p>{selectedBooking.customerPhone}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-600">Email</h4>
                  <p>{selectedBooking.customerEmail}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-600">Device</h4>
                  <p>{selectedBooking.deviceModel}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-600">Service</h4>
                  <p>{selectedBooking.repairService}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-600">Appointment</h4>
                  <p>{formatDate(selectedBooking.appointmentDate)} at {selectedBooking.appointmentTime}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-600">Price</h4>
                  <p className="font-bold text-[#1e3a5f]">Call for price</p>
                </div>
              </div>
              
              {selectedBooking.notes && (
                <div>
                  <h4 className="font-medium text-gray-600">Notes</h4>
                  <p className="bg-gray-50 p-3 rounded">{selectedBooking.notes}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default BookingDashboard;
