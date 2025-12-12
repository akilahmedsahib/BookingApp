// src/components/user/SlotCard/SlotCard.tsx
import React from 'react';
import { Calendar, Clock, User, MapPin, Stethoscope } from 'lucide-react';
import { format } from 'date-fns';
import { DoctorSlot } from '../../../services/types';
import Card from '../../common/Card/Card';
import Button from '../../common/Button/Button';
import { cn } from '../../../utils/helpers';

interface SlotCardProps {
  slot: DoctorSlot;
  onBook: (slot: DoctorSlot) => void;
  compact?: boolean;
}

const SlotCard: React.FC<SlotCardProps> = ({ slot, onBook, compact = false }) => {
  const isFull = slot.status === 'FULL';
  const isAvailable = slot.status === 'AVAILABLE';
  const availableSlots = slot.maxPatients - slot.bookedPatients;

  const statusColors = {
    AVAILABLE: 'bg-green-100 text-green-800',
    FULL: 'bg-red-100 text-red-800',
    CANCELLED: 'bg-gray-100 text-gray-800',
  };

  return (
    <Card
      variant="elevated"
      hover={isAvailable}
      className={cn(
        'overflow-hidden',
        !isAvailable && 'opacity-80',
        compact && 'max-w-sm'
      )}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-secondary-900">{slot.doctorName}</h3>
            <div className="flex items-center mt-1 text-secondary-600">
              <Stethoscope className="w-4 h-4 mr-1" />
              <span className="text-sm">{slot.specialization}</span>
            </div>
          </div>
          <span className={cn(
            'px-2 py-1 rounded-full text-xs font-medium',
            statusColors[slot.status]
          )}>
            {slot.status}
          </span>
        </div>

        {/* Details */}
        <div className="space-y-3 mb-4">
          <div className="flex items-center text-secondary-700">
            <Calendar className="w-4 h-4 mr-2 text-secondary-400" />
            <span className="text-sm">
              {format(new Date(slot.date), 'MMM dd, yyyy')}
            </span>
          </div>
          <div className="flex items-center text-secondary-700">
            <Clock className="w-4 h-4 mr-2 text-secondary-400" />
            <span className="text-sm">
              {format(new Date(slot.startTime), 'hh:mm a')} - {format(new Date(slot.endTime), 'hh:mm a')}
            </span>
          </div>
          {slot.location && (
            <div className="flex items-center text-secondary-700">
              <MapPin className="w-4 h-4 mr-2 text-secondary-400" />
              <span className="text-sm">{slot.location}</span>
            </div>
          )}
          <div className="flex items-center justify-between pt-3 border-t border-secondary-100">
            <div className="flex items-center">
              <User className="w-4 h-4 mr-2 text-secondary-400" />
              <span className="text-sm">
                {slot.bookedPatients}/{slot.maxPatients} booked
              </span>
            </div>
            {slot.price && (
              <span className="text-lg font-bold text-primary-600">
                ${slot.price}
              </span>
            )}
          </div>
        </div>

        {/* Availability Indicator */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-secondary-600 mb-1">
            <span>Availability</span>
            <span>{availableSlots} slots left</span>
          </div>
          <div className="w-full bg-secondary-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${(slot.bookedPatients / slot.maxPatients) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Action Button */}
        <Button
          variant={isAvailable ? 'primary' : 'secondary'}
          size={compact ? 'sm' : 'md'}
          fullWidth
          disabled={!isAvailable}
          onClick={() => onBook(slot)}
          className="mt-auto"
        >
          {isAvailable ? 'Book Appointment' : 'Fully Booked'}
        </Button>
      </div>
    </Card>
  );
};

export default SlotCard;