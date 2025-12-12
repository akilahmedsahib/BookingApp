// src/context/SlotsContext.tsx - UPDATED
import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { DoctorSlot } from '../services/types';

interface SlotsState {
  slots: DoctorSlot[];
  filteredSlots: DoctorSlot[];
  loading: boolean;
  error: string | null;
  filters: {
    specialization: string;
    date: string;
    status: string;
  };
}

type SlotsAction =
  | { type: 'SET_SLOTS'; payload: DoctorSlot[] }
  | { type: 'ADD_SLOT'; payload: DoctorSlot }
  | { type: 'UPDATE_SLOT'; payload: DoctorSlot }
  | { type: 'DELETE_SLOT'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_FILTERS'; payload: Partial<SlotsState['filters']> }
  | { type: 'UPDATE_BOOKING_COUNT'; payload: { slotId: string; change: number } };

interface SlotsContextType {
  state: SlotsState;
  dispatch: React.Dispatch<SlotsAction>;
}

// Create and export the context
export const SlotsContext = createContext<SlotsContextType | undefined>(undefined);

const initialState: SlotsState = {
  slots: [],
  filteredSlots: [],
  loading: false,
  error: null,
  filters: {
    specialization: '',
    date: '',
    status: '',
  },
};

function slotsReducer(state: SlotsState, action: SlotsAction): SlotsState {
  switch (action.type) {
    case 'SET_SLOTS': {
      const filteredSlots = filterSlots(action.payload, state.filters);
      return {
        ...state,
        slots: action.payload,
        filteredSlots,
        loading: false,
      };
    }
    case 'ADD_SLOT': {
      const newSlots = [...state.slots, action.payload];
      const filteredSlots = filterSlots(newSlots, state.filters);
      return {
        ...state,
        slots: newSlots,
        filteredSlots,
      };
    }
    case 'UPDATE_SLOT': {
      const updatedSlots = state.slots.map(slot =>
        slot.id === action.payload.id ? action.payload : slot
      );
      const filteredSlots = filterSlots(updatedSlots, state.filters);
      return {
        ...state,
        slots: updatedSlots,
        filteredSlots,
      };
    }
    case 'DELETE_SLOT': {
      const filteredSlots = state.slots.filter(slot => slot.id !== action.payload);
      return {
        ...state,
        slots: filteredSlots,
        filteredSlots: filterSlots(filteredSlots, state.filters),
      };
    }
    case 'UPDATE_BOOKING_COUNT': {
      const updatedSlots = state.slots.map(slot => {
        if (slot.id === action.payload.slotId) {
          const newBookedPatients = slot.bookedPatients + action.payload.change;
          const newStatus: DoctorSlot['status'] = newBookedPatients >= slot.maxPatients ? 'FULL' : 'AVAILABLE';
          return {
            ...slot,
            bookedPatients: newBookedPatients,
            status: newStatus,
          };
        }
        return slot;
      });
      const filteredSlots = filterSlots(updatedSlots, state.filters);
      return {
        ...state,
        slots: updatedSlots,
        filteredSlots,
      };
    }
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_FILTERS': {
      const newFilters = { ...state.filters, ...action.payload };
      const filteredSlots = filterSlots(state.slots, newFilters);
      return {
        ...state,
        filters: newFilters,
        filteredSlots,
      };
    }
    default:
      return state;
  }
}

function filterSlots(slots: DoctorSlot[], filters: SlotsState['filters']): DoctorSlot[] {
  return slots.filter(slot => {
    if (filters.specialization && slot.specialization !== filters.specialization) return false;
    if (filters.date && slot.date !== filters.date) return false;
    if (filters.status && slot.status !== filters.status) return false;
    return true;
  });
}

export function SlotsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(slotsReducer, initialState);

  return (
    <SlotsContext.Provider value={{ state, dispatch }}>
      {children}
    </SlotsContext.Provider>
  );
}

// Export the hook
export function useSlots() {
  const context = useContext(SlotsContext);
  if (context === undefined) {
    throw new Error('useSlots must be used within SlotsProvider');
  }
  return context;
}