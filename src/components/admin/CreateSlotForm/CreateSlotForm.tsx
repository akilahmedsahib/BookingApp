// src/components/admin/CreateSlotForm/CreateSlotForm.tsx
import React, { useState } from 'react';
import { Calendar, Clock, User, MapPin, Stethoscope, DollarSign } from 'lucide-react';
import { format } from 'date-fns';
import { DoctorSlot } from '../../../services/types';
import Card from '../../common/Card/Card';
import Button from '../../common/Button/Button';
import Input from '../../common/Input/Input';

interface CreateSlotFormProps {
  onSubmit: (slot: Omit<DoctorSlot, 'id' | 'bookedPatients' | 'status'>) => void;
  loading?: boolean;
}

const specializations = [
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
];

const CreateSlotForm: React.FC<CreateSlotFormProps> = ({ onSubmit, loading = false }) => {
  const [formData, setFormData] = useState({
    doctorName: '',
    specialization: '',
    startTime: '',
    endTime: '',
    date: format(new Date(), 'yyyy-MM-dd'),
    maxPatients: 10,
    price: '',
    location: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.doctorName.trim()) {
      newErrors.doctorName = 'Doctor name is required';
    }
    
    if (!formData.specialization) {
      newErrors.specialization = 'Specialization is required';
    }
    
    if (!formData.startTime) {
      newErrors.startTime = 'Start time is required';
    }
    
    if (!formData.endTime) {
      newErrors.endTime = 'End time is required';
    }
    
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    
    if (formData.maxPatients < 1) {
      newErrors.maxPatients = 'Must have at least 1 patient slot';
    }
    
    if (formData.maxPatients > 50) {
      newErrors.maxPatients = 'Cannot exceed 50 patients per slot';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    onSubmit({
      ...formData,
      price: formData.price ? parseFloat(formData.price) : undefined,
    });

    // Reset form
    setFormData({
      doctorName: '',
      specialization: '',
      startTime: '',
      endTime: '',
      date: format(new Date(), 'yyyy-MM-dd'),
      maxPatients: 10,
      price: '',
      location: '',
    });
  };

  const handleChange = (field: keyof typeof formData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-secondary-900">Create Doctor Slot</h2>
        <p className="text-secondary-600 mt-1">Add a new appointment slot for patients</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Doctor Name */}
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Doctor Name *
            </label>
            <Input
              type="text"
              value={formData.doctorName}
              onChange={(e) => handleChange('doctorName', e.target.value)}
              placeholder="Dr. John Smith"
              error={errors.doctorName}
              icon={<User className="w-4 h-4" />}
              required
            />
          </div>

          {/* Specialization */}
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Specialization *
            </label>
            <select
              value={formData.specialization}
              onChange={(e) => handleChange('specialization', e.target.value)}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                errors.specialization ? 'border-red-500' : 'border-secondary-300'
              }`}
            >
              <option value="">Select specialization</option>
              {specializations.map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
            {errors.specialization && (
              <p className="mt-1 text-sm text-red-600">{errors.specialization}</p>
            )}
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Date *
            </label>
            <Input
              type="date"
              value={formData.date}
              onChange={(e) => handleChange('date', e.target.value)}
              min={format(new Date(), 'yyyy-MM-dd')}
              error={errors.date}
              icon={<Calendar className="w-4 h-4" />}
              required
            />
          </div>

          {/* Start Time */}
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Start Time *
            </label>
            <Input
              type="time"
              value={formData.startTime}
              onChange={(e) => handleChange('startTime', e.target.value)}
              error={errors.startTime}
              icon={<Clock className="w-4 h-4" />}
              required
            />
          </div>

          {/* End Time */}
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              End Time *
            </label>
            <Input
              type="time"
              value={formData.endTime}
              onChange={(e) => handleChange('endTime', e.target.value)}
              error={errors.endTime}
              icon={<Clock className="w-4 h-4" />}
              required
            />
          </div>

          {/* Max Patients */}
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Maximum Patients *
            </label>
            <Input
              type="number"
              value={formData.maxPatients}
              onChange={(e) => handleChange('maxPatients', parseInt(e.target.value))}
              min="1"
              max="50"
              error={errors.maxPatients}
              icon={<User className="w-4 h-4" />}
              required
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Consultation Fee
            </label>
            <Input
              type="number"
              value={formData.price}
              onChange={(e) => handleChange('price', e.target.value)}
              min="0"
              step="0.01"
              placeholder="0.00"
              icon={<DollarSign className="w-4 h-4" />}
            />
          </div>

          {/* Location */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Location
            </label>
            <Input
              type="text"
              value={formData.location}
              onChange={(e) => handleChange('location', e.target.value)}
              placeholder="Hospital or Clinic Address"
              icon={<MapPin className="w-4 h-4" />}
            />
          </div>
        </div>

        <div className="flex justify-end space-x-4 pt-6 border-t border-secondary-200">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setFormData({
                doctorName: '',
                specialization: '',
                startTime: '',
                endTime: '',
                date: format(new Date(), 'yyyy-MM-dd'),
                maxPatients: 10,
                price: '',
                location: '',
              });
              setErrors({});
            }}
          >
            Clear All
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={loading}
            icon={<Stethoscope className="w-4 h-4" />}
          >
            Create Slot
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default CreateSlotForm;