// src/components/admin/SlotsList/SlotsList.tsx
import React, { useState } from 'react';
import { Edit, Trash2, Eye, Users } from 'lucide-react';
import { useSlots } from '../../../context/SlotsContext';
import { DoctorSlot } from '../../../services/types';
import Card from '../../common/Card/Card';
import Button from '../../common/Button/Button';
import { formatDate, formatTime } from '../../../utils/helpers';

const SlotsList: React.FC = () => {
  const { state, dispatch } = useSlots();
  const [selectedSlot, setSelectedSlot] = useState<DoctorSlot | null>(null);

  const handleDelete = (slotId: string) => {
    if (window.confirm('Are you sure you want to delete this slot?')) {
      dispatch({ type: 'DELETE_SLOT', payload: slotId });
    }
  };

  const handleEdit = (slot: DoctorSlot) => {
    // In real app, this would open an edit form
    console.log('Edit slot:', slot);
  };

  const handleView = (slot: DoctorSlot) => {
    setSelectedSlot(slot);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-secondary-900">
          All Doctor Slots ({state.slots.length})
        </h3>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            Export CSV
          </Button>
        </div>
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
            {state.slots.map((slot) => (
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
                      onClick={() => handleView(slot)}
                      icon={<Eye className="w-4 h-4" />}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(slot)}
                      icon={<Edit className="w-4 h-4" />}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(slot.id)}
                      icon={<Trash2 className="w-4 h-4 text-red-600" />}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {state.slots.length === 0 && (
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
  );
};

export default SlotsList;