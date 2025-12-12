// src/pages/BookingPage.tsx
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, Phone, Mail, Check } from 'lucide-react';
import { useSlots } from '../context/SlotsContext';
import Card from '../components/common/Card/Card';
import Button from '../components/common/Button/Button';
import Input from '../components/common/Input/Input';
import { formatDate, formatTime } from '../utils/helpers';

const BookingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useSlots();
  const [formData, setFormData] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const slot = state.slots.find(s => s.id === id);

  if (!slot) {
    return (
      <div className="min-h-screen bg-secondary-50 flex items-center justify-center">
        <Card className="max-w-md text-center p-8">
          <h2 className="text-2xl font-bold text-secondary-900 mb-4">
            Slot Not Found
          </h2>
          <p className="text-secondary-600 mb-6">
            The appointment slot you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/')} icon={<ArrowLeft className="w-4 h-4" />}>
            Back to Home
          </Button>
        </Card>
      </div>
    );
  }

  const isFull = slot.status === 'FULL';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Update booking count
      dispatch({
        type: 'UPDATE_BOOKING_COUNT',
        payload: { slotId: slot.id, change: 1 }
      });

      setBookingSuccess(true);
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof typeof formData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  if (bookingSuccess) {
    return (
      <div className="min-h-screen bg-secondary-50 py-12">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center p-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-secondary-900 mb-4">
              Booking Confirmed! 🎉
            </h2>
            <p className="text-secondary-600 mb-6">
              Your appointment with {slot.doctorName} has been successfully booked.
              A confirmation email has been sent to {formData.patientEmail}.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-green-800 mb-2">Appointment Details</h3>
              <div className="space-y-2 text-left">
                <div className="flex justify-between">
                  <span className="text-secondary-600">Doctor:</span>
                  <span className="font-medium">{slot.doctorName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-600">Date:</span>
                  <span className="font-medium">{formatDate(slot.date)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-600">Time:</span>
                  <span className="font-medium">
                    {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-600">Reference:</span>
                  <span className="font-medium">APT-{Date.now().toString().slice(-8)}</span>
                </div>
              </div>
            </div>
            <div className="flex space-x-4 justify-center">
              <Button variant="outline" onClick={() => navigate('/')}>
                Back to Home
              </Button>
              <Button variant="primary" onClick={() => window.print()}>
                Print Confirmation
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary-50 py-8">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-secondary-600 hover:text-primary-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Slot Details */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-secondary-900 mb-2">
                    {slot.doctorName}
                  </h2>
                  <p className="text-primary-600 font-medium">{slot.specialization}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center text-secondary-700">
                    <Calendar className="w-5 h-5 mr-3 text-secondary-400" />
                    <div>
                      <div className="font-medium">Date</div>
                      <div className="text-sm">{formatDate(slot.date)}</div>
                    </div>
                  </div>
                  <div className="flex items-center text-secondary-700">
                    <Clock className="w-5 h-5 mr-3 text-secondary-400" />
                    <div>
                      <div className="font-medium">Time</div>
                      <div className="text-sm">
                        {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                      </div>
                    </div>
                  </div>
                  {slot.location && (
                    <div className="flex items-center text-secondary-700">
                      <Calendar className="w-5 h-5 mr-3 text-secondary-400" />
                      <div>
                        <div className="font-medium">Location</div>
                        <div className="text-sm">{slot.location}</div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-secondary-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-secondary-600">Available Slots:</span>
                    <span className="font-bold">
                      {slot.maxPatients - slot.bookedPatients} left
                    </span>
                  </div>
                  <div className="w-full bg-secondary-200 rounded-full h-3">
                    <div
                      className="bg-primary-600 h-3 rounded-full transition-all duration-300"
                      style={{
                        width: `${(slot.bookedPatients / slot.maxPatients) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                {slot.price && (
                  <div className="pt-4 border-t border-secondary-200">
                    <div className="flex justify-between items-center">
                      <span className="text-secondary-600">Consultation Fee:</span>
                      <span className="text-2xl font-bold text-primary-600">
                        ${slot.price}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Right Column - Booking Form */}
          <div className="lg:col-span-2">
            <Card>
              <h3 className="text-xl font-bold text-secondary-900 mb-6">
                Book Appointment
              </h3>

              {isFull ? (
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                  <div className="text-red-600 font-medium text-lg mb-2">
                    This slot is fully booked
                  </div>
                  <p className="text-secondary-600 mb-4">
                    All available appointments for this time slot have been taken.
                    Please select another slot or check back later.
                  </p>
                  <Button variant="primary" onClick={() => navigate('/')}>
                    Browse Other Slots
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Full Name *"
                      value={formData.patientName}
                      onChange={handleInputChange('patientName')}
                      placeholder="Enter your full name"
                      icon={<User className="w-4 h-4" />}
                      required
                    />
                    <Input
                      label="Email Address *"
                      type="email"
                      value={formData.patientEmail}
                      onChange={handleInputChange('patientEmail')}
                      placeholder="Enter your email"
                      icon={<Mail className="w-4 h-4" />}
                      required
                    />
                    <Input
                      label="Phone Number *"
                      type="tel"
                      value={formData.patientPhone}
                      onChange={handleInputChange('patientPhone')}
                      placeholder="Enter your phone number"
                      icon={<Phone className="w-4 h-4" />}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      value={formData.notes}
                      onChange={handleInputChange('notes')}
                      placeholder="Any specific concerns or requirements"
                      className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors min-h-[100px]"
                    />
                  </div>

                  <div className="bg-secondary-50 rounded-lg p-6">
                    <h4 className="font-medium text-secondary-900 mb-4">
                      Appointment Summary
                    </h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-secondary-600">Doctor:</span>
                        <span className="font-medium">{slot.doctorName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-secondary-600">Date:</span>
                        <span className="font-medium">{formatDate(slot.date)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-secondary-600">Time:</span>
                        <span className="font-medium">
                          {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                        </span>
                      </div>
                      {slot.price && (
                        <div className="flex justify-between border-t border-secondary-200 pt-3">
                          <span className="text-secondary-900 font-medium">Total:</span>
                          <span className="text-xl font-bold text-primary-600">
                            ${slot.price}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-secondary-200">
                    <div className="flex items-start space-x-4 mb-6">
                      <input
                        type="checkbox"
                        id="terms"
                        className="mt-1"
                        required
                      />
                      <label htmlFor="terms" className="text-sm text-secondary-600">
                        I agree to the Terms of Service and Privacy Policy. I understand that 
                        I may receive appointment reminders via email or SMS.
                      </label>
                    </div>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      loading={isSubmitting}
                      fullWidth
                    >
                      Confirm Booking
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;