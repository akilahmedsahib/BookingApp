// src/utils/constants.ts
// Remove the import.meta.env reference for now
export const API_BASE_URL = 'http://localhost:3000/api';

export const STATUS_COLORS = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  CONFIRMED: 'bg-green-100 text-green-800',
  FAILED: 'bg-red-100 text-red-800',
  CANCELLED: 'bg-gray-100 text-gray-800',
  AVAILABLE: 'bg-green-100 text-green-800',
  FULL: 'bg-red-100 text-red-800',
} as const;

export const SPECIALIZATIONS = [
  'Cardiology',
  'Dermatology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Psychiatry',
  'Radiology',
  'Surgery',
  'Dentistry',
  'Ophthalmology',
] as const;