// src/App.tsx - SIMPLIFIED WORKING VERSION
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/layout/Header/Header';
import Footer from './components/layout/Footer/Footer';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import BookingPage from './pages/BookingPage';
import NotFound from './pages/NotFound';
import './App.css';

// Mock data
const mockSlots = [
  {
    id: '1',
    doctorName: 'Dr. Sarah Johnson',
    specialization: 'Cardiology',
    startTime: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
    endTime: new Date(Date.now() + 86400000 + 3 * 3600000).toISOString(),
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    maxPatients: 15,
    bookedPatients: 8,
    status: 'AVAILABLE' as const,
    price: 150,
    location: 'City Heart Hospital, Downtown',
  },
  {
    id: '2',
    doctorName: 'Dr. Michael Chen',
    specialization: 'Neurology',
    startTime: new Date(Date.now() + 2 * 86400000).toISOString(),
    endTime: new Date(Date.now() + 2 * 86400000 + 3 * 3600000).toISOString(),
    date: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
    maxPatients: 10,
    bookedPatients: 10,
    status: 'FULL' as const,
    price: 200,
    location: 'Neuro Care Center',
  },
  {
    id: '3',
    doctorName: 'Dr. Emily Brown',
    specialization: 'Dermatology',
    startTime: new Date(Date.now() + 86400000).toISOString(),
    endTime: new Date(Date.now() + 86400000 + 3 * 3600000).toISOString(),
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    maxPatients: 20,
    bookedPatients: 12,
    status: 'AVAILABLE' as const,
    price: 120,
    location: 'Skin Health Clinic',
  },
];

// Simple Login Component
const Login: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-secondary-900">Login</h2>
          <p className="text-secondary-600 mt-2">Choose your role to continue</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => {
              localStorage.setItem('userRole', 'user');
              navigate('/');
            }}
            className="w-full p-4 border-2 border-secondary-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-left"
          >
            <div className="flex items-center">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold">Patient Login</div>
                <div className="text-sm text-secondary-500">Browse and book appointments</div>
              </div>
            </div>
          </button>

          <button
            onClick={() => {
              localStorage.setItem('userRole', 'admin');
              navigate('/admin');
            }}
            className="w-full p-4 border-2 border-secondary-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-left"
          >
            <div className="flex items-center">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold">Admin Login</div>
                <div className="text-sm text-secondary-500">Manage appointments and doctors</div>
              </div>
            </div>
          </button>

          <div className="pt-4 border-t border-secondary-200">
            <button
              onClick={() => navigate('/')}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Create a simple SlotsContext
const SlotsContext = React.createContext<any>(null);

const SlotsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [slots, setSlots] = useState(mockSlots);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    // Simulate loading
    setTimeout(() => {
      setSlots(mockSlots);
      setLoading(false);
    }, 500);
  }, []);

  const updateSlotBooking = (slotId: string, change: number) => {
    setSlots(prev => prev.map(slot => {
      if (slot.id === slotId) {
        const newBookedPatients = slot.bookedPatients + change;
        return {
          ...slot,
          bookedPatients: newBookedPatients,
          status: newBookedPatients >= slot.maxPatients ? 'FULL' : 'AVAILABLE',
        };
      }
      return slot;
    }));
  };

  return (
    <SlotsContext.Provider value={{ slots, loading, updateSlotBooking }}>
      {children}
    </SlotsContext.Provider>
  );
};

// Update Home component to use context
const HomeWithContext: React.FC = () => {
  const context = React.useContext(SlotsContext);
  if (!context) return <div>Loading...</div>;
  
  return <Home {...context} />;
};

function App() {
  return (
    <Router>
      <SlotsProvider>
        <div className="min-h-screen flex flex-col">
          <Toaster position="top-right" />
          
          {/* Simple navigation */}
          <nav className="bg-white border-b border-secondary-200">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
              <Link to="/" className="text-xl font-bold text-primary-600">
                HealthBook
              </Link>
              <div className="flex items-center space-x-4">
                <Link to="/" className="text-secondary-700 hover:text-primary-600">
                  Home
                </Link>
                <Link to="/login" className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">
                  Login
                </Link>
                <Link to="/admin" className="bg-secondary-600 text-white px-4 py-2 rounded-lg hover:bg-secondary-700">
                  Admin
                </Link>
              </div>
            </div>
          </nav>
          
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomeWithContext />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/booking/:id" element={<BookingPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          
          <Footer />
        </div>
      </SlotsProvider>
    </Router>
  );
}

export default App;