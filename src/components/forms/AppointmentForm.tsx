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

  const [availableSlots, setAvailableSlots] = useState<string[] | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);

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

  // ✅ FIXED: robust response parsing
  const fetchAvailableSlots = async (date: string) => {
    if (!date) return;

    setLoadingSlots(true);

    try {
      const res = await fetch("https://sinaiii.app.n8n.cloud/webhook-test/available-slots", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ date }),
      });

      const data = await res.json();

      // ✅ handles BOTH formats:
      // { availableSlots: [] }
      // OR [ { availableSlots: [] } ]
      const slots =
        data?.availableSlots ??
        data?.[0]?.availableSlots ??
        null;

      setAvailableSlots(slots);
    } catch (err) {
      console.error("Failed to fetch slots", err);
      setAvailableSlots(null);
    } finally {
      setLoadingSlots(false);
    }
  };

  const onSubmit = async (data: AppointmentFormData) => {
    setIsSubmitting(true);

    try {
      const res = await fetch(
        "https://sinaiii.app.n8n.cloud/webhook-test/confirm-appointment",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const webhookResponse = await res.json().catch(() => null);

      const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');

      const newAppointment = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        webhookResponse,
      };

      localStorage.setItem('appointments', JSON.stringify([...appointments, newAppointment]));

      setIsSuccess(true);

      toast.success("Appointment booked successfully!", {
        description: `Scheduled for ${data.date} at ${data.timeSlot}`,
      });

      setTimeout(() => {
        setIsSuccess(false);
        reset();
        setAvailableSlots(null);
      }, 3000);

    } catch (error) {
      console.error(error);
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
            {/* UI unchanged */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <User size={16} className="text-primary-600" />
                Full Name
              </label>
              <input {...register('fullName')} type="text" className="w-full px-4 py-3 rounded-xl border" />
              {errors.fullName && <p className="text-red-500">{errors.fullName.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label>Email</label>
                <input {...register('email')} type="email" className="w-full px-4 py-3 rounded-xl border" />
              </div>

              <div>
                <label>Phone</label>
                <input {...register('phoneNumber')} type="tel" className="w-full px-4 py-3 rounded-xl border" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label>Date</label>
                <input
                  {...register('date')}
                  type="date"
                  min={today}
                  onChange={(e) => {
                    const value = e.target.value;
                    setValue('date', value);
                    fetchAvailableSlots(value);
                  }}
                  className="w-full px-4 py-3 rounded-xl border"
                />
              </div>

              <div>
                <label>Time Slot</label>
                <select {...register('timeSlot')} className="w-full px-4 py-3 rounded-xl border">
                  <option value="">
                    {loadingSlots ? "Loading..." : "Select Slot"}
                  </option>

                  {(availableSlots?.length ? availableSlots : TIME_SLOTS).map(slot => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label>Reason</label>
              <textarea {...register('reason')} className="w-full px-4 py-3 rounded-xl border" />
            </div>

            <button type="submit" disabled={isSubmitting} className="w-full btn-primary">
              {isSubmitting ? "Booking..." : "Confirm Appointment"}
            </button>

          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};