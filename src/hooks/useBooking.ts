// src/hooks/useBooking.ts
import { useState } from 'react';
import toast from 'react-hot-toast';

export function useBooking() {
  const [isLoading, setIsLoading] = useState(false);

  const bookAppointment = async (
    slotId: string,
    bookingData: any
  ) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success('Appointment booked successfully!');
      return { success: true };
    } catch (error) {
      toast.error('Failed to book appointment. Please try again.');
      return { success: false, error };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    bookAppointment,
    isLoading,
  };
}