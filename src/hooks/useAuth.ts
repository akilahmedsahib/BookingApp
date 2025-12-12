// src/hooks/useAuth.ts - UPDATED
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

// Re-export the hook from context
export { useAuth } from '../context/AuthContext';

// Alternative: Create a wrapper if needed
export function useAuthHook() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthHook must be used within AuthProvider');
  }
  return context;
}