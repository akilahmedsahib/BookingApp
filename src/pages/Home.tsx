// src/pages/Home.tsx - UPDATED
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import SlotCard from '../components/user/SlotCard/SlotCard';
import Card from '../components/common/Card/Card';
import Button from '../components/common/Button/Button';
import Input from '../components/common/Input/Input';

interface HomeProps {
  slots: any[];
  loading: boolean;
  updateSlotBooking: (slotId: string, change: number) => void;
}

const Home: React.FC<HomeProps> = ({ slots, loading, updateSlotBooking }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    specialization: '',
    date: '',
    status: '',
  });

  const specializations = Array.from(
    new Set(slots.map(slot => slot.specialization))
  );

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleBookSlot = (slot: any) => {
    navigate(`/booking/${slot.id}`);
  };

  const filteredSlots = slots.filter(slot => {
    if (searchQuery && !slot.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !slot.specialization.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !slot.location?.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (filters.specialization && slot.specialization !== filters.specialization) return false;
    if (filters.date && slot.date !== filters.date) return false;
    if (filters.status && slot.status !== filters.status) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Book Your Doctor Appointment
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Find and book appointments with top specialists in your area. 
              Simple, fast, and reliable healthcare scheduling.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                variant="secondary"
                onClick={() => navigate('/login')}
                className="bg-white text-primary-600 hover:bg-primary-50"
              >
                Login to Book
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/admin')}
                className="border-white text-white hover:bg-white/10"
              >
                Doctor/Admin Access
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="container mx-auto px-4 -mt-8">
        <Card className="shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search doctors, specializations, or locations..."
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleSearch(e.target.value)}
                icon={<Search className="w-5 h-5" />}
                className="text-lg py-3"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              icon={<Filter className="w-5 h-5" />}
            >
              Filters
            </Button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-secondary-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Specialization
                  </label>
                  <select
                    className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    value={filters.specialization}
                    onChange={(e) => setFilters(prev => ({ ...prev, specialization: e.target.value }))}
                  >
                    <option value="">All Specializations</option>
                    {specializations.map(spec => (
                      <option key={spec} value={spec}>{spec}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Date
                  </label>
                  <Input
                    type="date"
                    value={filters.date}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                      setFilters(prev => ({ ...prev, date: e.target.value }))
                    }
                    icon={<CalendarIcon className="w-4 h-4" />}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Status
                  </label>
                  <select
                    className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    value={filters.status}
                    onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                  >
                    <option value="">All Status</option>
                    <option value="AVAILABLE">Available</option>
                    <option value="FULL">Full</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Slots Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-secondary-900">
              Available Appointments
            </h2>
            <p className="text-secondary-600">
              {filteredSlots.length} slots found
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-secondary-600">Sort by:</span>
            <select className="border border-secondary-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="date">Date</option>
              <option value="name">Doctor Name</option>
              <option value="price">Price</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <Card key={i} className="animate-pulse">
                <div className="h-64 bg-secondary-200 rounded-lg"></div>
              </Card>
            ))}
          </div>
        ) : filteredSlots.length === 0 ? (
          <Card className="text-center py-12">
            <div className="text-secondary-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-700 mb-2">
              No appointments found
            </h3>
            <p className="text-secondary-500">
              Try adjusting your search or filters
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSlots.map(slot => (
              <SlotCard
                key={slot.id}
                slot={slot}
                onBook={handleBookSlot}
              />
            ))}
          </div>
        )}
      </div>

      {/* Stats Section */}
      <div className="bg-white border-t border-secondary-200 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">5,000+</div>
              <div className="text-secondary-600">Doctors Registered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">98%</div>
              <div className="text-secondary-600">Patient Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">24/7</div>
              <div className="text-secondary-600">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;