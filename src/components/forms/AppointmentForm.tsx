import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, User, Mail, Phone, FileText, CheckCircle2, Loader2, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const appointmentSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phoneNumber: z.string().regex(/^\+?[\d\s-]{10,}$/, "Invalid phone number format"),
  date: z.string().min(1, "Please select a date").refine((val) => {
    const selected = new Date(val);
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return selected >= now;
  }, "Date cannot be in the past"),
  timeSlot: z.string().min(1, "Please select a time slot"),
  reason: z.string().optional(),
});

type AppointmentFormData = z.infer<typeof appointmentSchema>;

const TIME_SLOTS = [
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "12:00 PM - 1:00 PM",
  "2:00 PM - 3:00 PM",
  "3:00 PM - 4:00 PM",
  "4:00 PM - 5:00 PM",
];

export const AppointmentForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
  });

  const onSubmit = async (data: AppointmentFormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    try {
      // Store in localStorage
      const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      const newAppointment = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem('appointments', JSON.stringify([...appointments, newAppointment]));
      
      setIsSuccess(true);
      toast.success("Appointment booked successfully!", {
        description: `Scheduled for ${data.date} at ${data.timeSlot}`,
      });
      
      // Delay reset to show success state
      setTimeout(() => {
        setIsSuccess(false);
        reset();
      }, 3000);
    } catch (error) {
      toast.error("Failed to book appointment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center justify-center py-12 space-y-6 text-center"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <CheckCircle2 size={48} />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Appointment Confirmed!</h2>
              <p className="text-slate-600">We've sent a confirmation email to {watch('email')}.</p>
            </div>
            <button
              onClick={() => setIsSuccess(false)}
              className="btn-secondary"
            >
              Book Another Appointment
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <User size={16} className="text-primary-600" />
                Full Name
              </label>
              <div className="relative">
                <input
                  {...register('fullName')}
                  type="text"
                  placeholder="John Doe"
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.fullName ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20'
                  } outline-none transition-all duration-200`}
                  aria-invalid={errors.fullName ? 'true' : 'false'}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{errors.fullName.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Mail size={16} className="text-primary-600" />
                  Email Address
                </label>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="john@example.com"
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.email ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20'
                  } outline-none transition-all duration-200`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{errors.email.message}</p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Phone size={16} className="text-primary-600" />
                  Phone Number
                </label>
                <input
                  {...register('phoneNumber')}
                  type="tel"
                  placeholder="(123) 456-7890"
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.phoneNumber ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20'
                  } outline-none transition-all duration-200`}
                />
                {errors.phoneNumber && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{errors.phoneNumber.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Date Selection */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Calendar size={16} className="text-primary-600" />
                  Appointment Date
                </label>
                <div className="relative">
                  <input
                    {...register('date')}
                    type="date"
                    min={today}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.date ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20'
                    } outline-none transition-all duration-200 appearance-none bg-white`}
                    onChange={(e) => setValue('date', e.target.value)}
                  />
                  {errors.date && (
                    <p className="mt-1 text-xs text-red-500 font-medium">{errors.date.message}</p>
                  )}
                </div>
              </div>

              {/* Time Slot */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Clock size={16} className="text-primary-600" />
                  Preferred Time
                </label>
                <select
                  {...register('timeSlot')}
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.timeSlot ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20'
                  } outline-none transition-all duration-200 appearance-none bg-white`}
                >
                  <option value="">Select a time slot</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.timeSlot && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{errors.timeSlot.message}</p>
                )}
              </div>
            </div>

            {/* Reason for Visit */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <FileText size={16} className="text-primary-600" />
                Reason for Visit (Optional)
              </label>
              <textarea
                {...register('reason')}
                rows={3}
                placeholder="Briefly describe your concern..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200 resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-primary py-4 text-lg font-semibold flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Booking Appointment...
                </>
              ) : (
                "Confirm Appointment"
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
