export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'RESCHEDULED' | 'CANCELLED';

export interface Appointment {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  date: string;
  timeSlot: string;
  reason?: string;
  status: AppointmentStatus;
  createdAt: string;
}
