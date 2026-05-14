import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { X, User, Phone, Mail, Calendar, Clock, FileText, Loader2, Tag } from 'lucide-react';
import type { Appointment } from '../../types/appointment';
import { toast } from 'sonner';

const editSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phoneNumber: z.string().min(10, "Invalid phone"),
  date: z.string().min(1, "Date is required"),
  timeSlot: z.string().min(1, "Time is required"),
  status: z.enum(['PENDING', 'TREATED', 'RESCHEDULED', 'CANCELLED']),
  reason: z.string().optional(),
});

type FormData = z.infer<typeof editSchema>;

const TIME_SLOTS = [
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "12:00 PM - 1:00 PM",
  "2:00 PM - 3:00 PM",
  "3:00 PM - 4:00 PM",
  "4:00 PM - 5:00 PM",
];

interface Props {
  appointment: Appointment;
  onClose: () => void;
  onSuccess: (appointment: Appointment) => void;
}

export const EditAppointmentModal = ({ appointment, onClose, onSuccess }: Props) => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(editSchema),
    defaultValues: {
      fullName: appointment.fullName,
      email: appointment.email,
      phoneNumber: appointment.phoneNumber,
      date: appointment.date,
      timeSlot: appointment.timeSlot,
      status: appointment.status,
      reason: appointment.reason || '',
    }
  });

  const onSubmit = async (data: FormData) => {
  try {
    const response = await fetch("https://sinaiii.app.n8n.cloud/webhook/update-patient", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: appointment.id, // important if backend needs to identify record
        ...data, // 👈 this sends fullName, email, phoneNumber, date, etc.
      }),
    });

    if (!response.ok) {
      throw new Error("Webhook request failed");
    }

    const result = await response.json().catch(() => null);

    const updatedAppointment: Appointment = {
      ...appointment,
      ...data,
    };

    onSuccess(updatedAppointment);
    toast.success("Appointment updated successfully");

  } catch (error) {
    console.error(error);
    toast.error("Failed to update appointment");
  }
};

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Edit Appointment</h2>
            <p className="text-sm text-slate-500">Update patient details, schedule or status.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6">
          <div className="space-y-4">
            {/* Patient Name */}
            <div>
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2 mb-2">
                <User size={14} className="text-primary-600" />
                Patient Name
              </label>
              <input 
                {...register('fullName')}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none transition-all"
                placeholder="Full Name"
              />
              {errors.fullName && <p className="mt-1 text-xs text-red-500">{errors.fullName.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2 mb-2">
                  <Mail size={14} className="text-primary-600" />
                  Email
                </label>
                <input 
                  {...register('email')}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none transition-all"
                  placeholder="email@example.com"
                />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2 mb-2">
                  <Phone size={14} className="text-primary-600" />
                  Phone
                </label>
                <input 
                  {...register('phoneNumber')}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none transition-all"
                  placeholder="Phone Number"
                />
                {errors.phoneNumber && <p className="mt-1 text-xs text-red-500">{errors.phoneNumber.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2 mb-2">
                  <Calendar size={14} className="text-primary-600" />
                  Date
                </label>
                <input 
                  type="date"
                  {...register('date')}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2 mb-2">
                  <Clock size={14} className="text-primary-600" />
                  Time Slot
                </label>
                <select 
                  {...register('timeSlot')}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none transition-all bg-white"
                >
                  {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2 mb-2">
                <Tag size={14} className="text-primary-600" />
                Appointment Status
              </label>
              <select 
                {...register('status')}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none transition-all bg-white"
              >
                <option value="PENDING">Pending</option>
                <option value="TREATED">Treated</option>
                <option value="RESCHEDULED">Rescheduled</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2 mb-2">
                <FileText size={14} className="text-primary-600" />
                Reason (Optional)
              </label>
              <textarea 
                {...register('reason')}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-primary-500 outline-none transition-all resize-none"
                rows={2}
                placeholder="Reason for visit..."
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-slate-200 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 transition-all"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={isSubmitting}
              className="flex-1 btn-primary py-3 rounded-xl disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : 'Save Changes'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};