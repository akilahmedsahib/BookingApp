// src/hooks/useSlots.ts - UPDATED
import { useContext } from 'react';
import { SlotsContext } from '../context/SlotsContext';

// Re-export the hook from context
export { useSlots } from '../context/SlotsContext';

// Alternative: Create a wrapper if needed
export function useSlotsHook() {
  const context = useContext(SlotsContext);
  if (context === undefined) {
    throw new Error('useSlotsHook must be used within SlotsProvider');
  }
  return context;
}