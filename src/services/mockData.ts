// src/services/mockData.ts
import { DoctorSlot, Booking, User } from './types';
import { addDays, setHours, setMinutes } from 'date-fns';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    email: 'sarah@example.com',
    role: 'ADMIN',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    id: '2',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'USER',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  },
  {
    id: '3',
    name: 'Dr. Michael Chen',
    email: 'michael@example.com',
    role: 'ADMIN',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
  },
];

export const mockSlots: DoctorSlot[] = [
  {
    id: '1',
    doctorName: 'Dr. Sarah Johnson',
    specialization: 'Cardiology',
    startTime: setHours(setMinutes(new Date(), 0), 9).toISOString(),
    endTime: setHours(setMinutes(new Date(), 0), 12).toISOString(),
    date: addDays(new Date(), 1).toISOString().split('T')[0],
    maxPatients: 15,
    bookedPatients: 8,
    status: 'AVAILABLE',
    price: 150,
    location: 'City Heart Hospital, Downtown',
  },
  {
    id: '2',
    doctorName: 'Dr. Michael Chen',
    specialization: 'Neurology',
    startTime: setHours(setMinutes(new Date(), 30), 14).toISOString(),
    endTime: setHours(setMinutes(new Date(), 0), 17).toISOString(),
    date: addDays(new Date(), 2).toISOString().split('T')[0],
    maxPatients: 10,
    bookedPatients: 10,
    status: 'FULL',
    price: 200,
    location: 'Neuro Care Center',
  },
  {
    id: '3',
    doctorName: 'Dr. Emily Brown',
    specialization: 'Dermatology',
    startTime: setHours(setMinutes(new Date(), 0), 10).toISOString(),
    endTime: setHours(setMinutes(new Date(), 0), 13).toISOString(),
    date: addDays(new Date(), 1).toISOString().split('T')[0],
    maxPatients: 20,
    bookedPatients: 12,
    status: 'AVAILABLE',
    price: 120,
    location: 'Skin Health Clinic',
  },
  {
    id: '4',
    doctorName: 'Dr. Robert Wilson',
    specialization: 'Orthopedics',
    startTime: setHours(setMinutes(new Date(), 0), 8).toISOString(),
    endTime: setHours(setMinutes(new Date(), 0), 11).toISOString(),
    date: addDays(new Date(), 3).toISOString().split('T')[0],
    maxPatients: 12,
    bookedPatients: 3,
    status: 'AVAILABLE',
    price: 180,
    location: 'Bone & Joint Center',
  },
  {
    id: '5',
    doctorName: 'Dr. Lisa Martinez',
    specialization: 'Pediatrics',
    startTime: setHours(setMinutes(new Date(), 0), 13).toISOString(),
    endTime: setHours(setMinutes(new Date(), 0), 16).toISOString(),
    date: addDays(new Date(), 2).toISOString().split('T')[0],
    maxPatients: 25,
    bookedPatients: 25,
    status: 'FULL',
    price: 100,
    location: "Children's Health Hospital",
  },
  {
    id: '6',
    doctorName: 'Dr. James Taylor',
    specialization: 'Ophthalmology',
    startTime: setHours(setMinutes(new Date(), 0), 9).toISOString(),
    endTime: setHours(setMinutes(new Date(), 0), 12).toISOString(),
    date: addDays(new Date(), 4).toISOString().split('T')[0],
    maxPatients: 8,
    bookedPatients: 1,
    status: 'AVAILABLE',
    price: 160,
    location: 'Vision Care Center',
  },
];

export const mockBookings: Booking[] = [
  {
    id: '1',
    slotId: '1',
    patientName: 'John Doe',
    patientEmail: 'john@example.com',
    patientPhone: '+1234567890',
    bookingTime: new Date().toISOString(),
    status: 'CONFIRMED',
    seats: 1,
    notes: 'Regular checkup',
  },
  {
    id: '2',
    slotId: '3',
    patientName: 'Jane Smith',
    patientEmail: 'jane@example.com',
    patientPhone: '+0987654321',
    bookingTime: new Date().toISOString(),
    status: 'PENDING',
    seats: 1,
    notes: 'Skin allergy consultation',
  },
];

// Mock API functions
export const mockApi = {
  getSlots: async (): Promise<DoctorSlot[]> => {
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
    return [...mockSlots];
  },

  createSlot: async (slot: Omit<DoctorSlot, 'id' | 'bookedPatients' | 'status'>): Promise<DoctorSlot> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newSlot: DoctorSlot = {
      ...slot,
      id: Date.now().toString(),
      bookedPatients: 0,
      status: 'AVAILABLE',
    };
    mockSlots.push(newSlot);
    return newSlot;
  },

  bookSlot: async (slotId: string, bookingData: any): Promise<Booking> => {
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate processing
    const slot = mockSlots.find(s => s.id === slotId);
    
    if (!slot || slot.bookedPatients >= slot.maxPatients) {
      throw new Error('Slot is not available');
    }

    const booking: Booking = {
      id: Date.now().toString(),
      slotId,
      ...bookingData,
      bookingTime: new Date().toISOString(),
      status: 'CONFIRMED',
      seats: 1,
    };

    slot.bookedPatients += 1;
    if (slot.bookedPatients >= slot.maxPatients) {
      slot.status = 'FULL';
    }

    mockBookings.push(booking);
    return booking;
  },
};