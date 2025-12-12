// src/pages/AdminDashboard.tsx - SIMPLIFIED
import React, { useState } from 'react';
import { Plus, Users, Calendar, TrendingUp, Edit, Trash2, Eye } from 'lucide-react';
import Card from '../components/common/Card/Card';
import Button from '../components/common/Button/Button';
import CreateSlotForm from '../components/admin/CreateSlotForm/CreateSlotForm';

// Mock slots data
const initialSlots = [
  {
    id: '1',
    doctorName: 'Dr. Sarah Johnson',
    specialization: 'Cardiology',
    startTime: new Date(Date.now() + 86400000).toISOString(),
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
];

const AdminDashboard: React.FC = () => {
  const [slots, setSlots] = useState(initialSlots);
  const [activeTab, setActiveTab] = useState('slots');

  const stats = {
    totalSlots: slots.length,
    bookedSlots: slots.reduce((acc, slot) => acc + slot.bookedPatients, 0),
    availableSlots: slots.reduce((acc, slot) => acc + (slot.maxPatients - slot.bookedPatients), 0),
    revenue: slots.reduce((acc, slot) => acc + (slot.bookedPatients * (slot.price || 0)), 0),
  };

  const handleCreateSlot = (slotData: any) => {
    const newSlot = {
      ...slotData,
      id: Date.now().toString(),
      bookedPatients: 0,
      status: 'AVAILABLE' as const,
    };
    setSlots(prev => [...prev, newSlot]);
  };

  const handleDeleteSlot = (slotId: string) => {
    if (window.confirm('Are you sure you want to delete this slot?')) {
      setSlots(prev => prev.filter(slot => slot.id !== slotId));
    }
  };

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Header */}
      <div className="bg-white border-b border-secondary-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-secondary-900">
                Admin Dashboard
              </h1>
              <p className="text-secondary-600">
                Welcome back, Admin User 👋
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-secondary-100 rounded-lg transition-colors">
                <Users className="w-5 h-5 text-secondary-600" />
              </button>
              <button className="p-2 hover:bg-secondary-100 rounded-lg transition-colors">
                <Calendar className="w-5 h-5 text-secondary-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <div className="flex items-center">
              <div className="p-3 bg-primary-100 rounded-lg mr-4">
                <Calendar className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-secondary-600">Total Slots</p>
                <p className="text-2xl font-bold text-secondary-900">{stats.totalSlots}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg mr-4">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-secondary-600">Booked Patients</p>
                <p className="text-2xl font-bold text-secondary-900">{stats.bookedSlots}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg mr-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-secondary-600">Available Slots</p>
                <p className="text-2xl font-bold text-secondary-900">{stats.availableSlots}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg mr-4">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-secondary-600">Revenue</p>
                <p className="text-2xl font-bold text-secondary-900">
                  ${stats.revenue.toFixed(2)}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <div className="border-b border-secondary-200 mb-6">
          <nav className="flex space-x-8">
            <button
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'slots'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-secondary-500 hover:text-secondary-700'
              }`}
              onClick={() => setActiveTab('slots')}
            >
              Manage Slots
            </button>
            <button
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'create'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-secondary-500 hover:text-secondary-700'
              }`}
              onClick={() => setActiveTab('create')}
            >
              <Plus className="w-4 h-4 inline mr-2" />
              Create Slot
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="mb-8">
          {activeTab === 'slots' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-secondary-900">
                  All Doctor Slots ({slots.length})
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-secondary-50">
                      <th className="p-3 text-left text-sm font-medium text-secondary-700 border-b">
                        Doctor
                      </th>
                      <th className="p-3 text-left text-sm font-medium text-secondary-700 border-b">
                        Specialization
                      </th>
                      <th className="p-3 text-left text-sm font-medium text-secondary-700 border-b">
                        Date & Time
                      </th>
                      <th className="p-3 text-left text-sm font-medium text-secondary-700 border-b">
                        Availability
                      </th>
                      <th className="p-3 text-left text-sm font-medium text-secondary-700 border-b">
                        Status
                      </th>
                      <th className="p-3 text-left text-sm font-medium text-secondary-700 border-b">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {slots.map((slot) => (
                      <tr key={slot.id} className="hover:bg-secondary-50 transition-colors">
                        <td className="p-3 border-b">
                          <div className="font-medium text-secondary-900">
                            {slot.doctorName}
                          </div>
                          <div className="text-sm text-secondary-500">
                            {slot.location}
                          </div>
                        </td>
                        <td className="p-3 border-b text-secondary-700">
                          {slot.specialization}
                        </td>
                        <td className="p-3 border-b">
                          <div className="text-sm text-secondary-900">
                            {formatDate(slot.date)}
                          </div>
                          <div className="text-xs text-secondary-500">
                            {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                          </div>
                        </td>
                        <td className="p-3 border-b">
                          <div className="flex items-center space-x-2">
                            <Users className="w-4 h-4 text-secondary-400" />
                            <span className="text-sm">
                              {slot.bookedPatients}/{slot.maxPatients}
                            </span>
                          </div>
                          <div className="w-32 bg-secondary-200 rounded-full h-2 mt-1">
                            <div
                              className="bg-primary-600 h-2 rounded-full"
                              style={{
                                width: `${(slot.bookedPatients / slot.maxPatients) * 100}%`,
                              }}
                            />
                          </div>
                        </td>
                        <td className="p-3 border-b">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              slot.status === 'AVAILABLE'
                                ? 'bg-green-100 text-green-800'
                                : slot.status === 'FULL'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {slot.status}
                          </span>
                        </td>
                        <td className="p-3 border-b">
                          <div className="flex space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              icon={<Eye className="w-4 h-4" />}
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              icon={<Edit className="w-4 h-4" />}
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteSlot(slot.id)}
                              icon={<Trash2 className="w-4 h-4 text-red-600" />}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {slots.length === 0 && (
                <Card className="text-center py-12">
                  <div className="text-secondary-400 mb-4">
                    <Users className="w-16 h-16 mx-auto" />
                  </div>
                  <h3 className="text-xl font-semibold text-secondary-700 mb-2">
                    No slots created yet
                  </h3>
                  <p className="text-secondary-500 mb-4">
                    Create your first doctor slot to get started
                  </p>
                </Card>
              )}
            </div>
          )}
          
          {activeTab === 'create' && (
            <CreateSlotForm
              onSubmit={handleCreateSlot}
              loading={false}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;