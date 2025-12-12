// src/services/types.ts
export interface DoctorSlot {
  id: string;
  doctorName: string;
  specialization: string;
  startTime: string;
  endTime: string;
  maxPatients: number;
  bookedPatients: number;
  date: string;
  status: 'AVAILABLE' | 'FULL' | 'CANCELLED';
  price?: number;
  location?: string;
}

export interface Booking {
  id: string;
  slotId: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  bookingTime: string;
  status: 'PENDING' | 'CONFIRMED' | 'FAILED' | 'CANCELLED';
  seats: number; // For doctor, this is always 1 patient per booking
  notes?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'USER';
  avatar?: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}