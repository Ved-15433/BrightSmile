import { AppointmentForm } from '../components/forms/AppointmentForm';
import { motion } from 'framer-motion';

export const BookAppointmentPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Book Your <span className="text-primary-600">Appointment</span>
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Fill out the form below to schedule your visit. Our team will confirm your appointment within 24 hours.
          </p>
        </motion.div>

        <div className="glass-card p-8 sm:p-10">
          <AppointmentForm />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-slate-500">
            Need immediate assistance? Call us at <a href="tel:+1234567890" className="text-primary-600 font-medium hover:underline">+1 (234) 567-890</a>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default BookAppointmentPage;
