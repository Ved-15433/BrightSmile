import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Calendar } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-primary-600 rounded-[3rem] my-20 mx-6 text-white overflow-hidden relative">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full blur-[100px] -z-0 translate-x-1/2 -translate-y-1/2 opacity-50" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-600 rounded-full blur-[100px] -z-0 -translate-x-1/2 translate-y-1/2 opacity-30" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-primary-500/30 text-primary-100 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-6 inline-block border border-primary-400/20"
          >
            Get In Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black mb-8 leading-tight"
          >
            Ready to Transform Your Smile?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-primary-100 text-lg mb-12 max-w-lg leading-relaxed"
          >
            Don't wait any longer for the smile you deserve. Schedule your consultation today and take the first step towards a healthier, brighter future.
          </motion.p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/10">
                <MapPin className="text-primary-200" />
              </div>
              <div>
                <p className="text-primary-200 text-sm font-medium">Location</p>
                <p className="font-bold">123 Smile Ave, Dental City, DC 20001</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/10">
                <Phone className="text-primary-200" />
              </div>
              <div>
                <p className="text-primary-200 text-sm font-medium">Phone</p>
                <p className="font-bold">(555) 123-4567</p>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-[2.5rem] p-10 text-slate-900 shadow-2xl"
        >
          <h3 className="text-2xl font-black mb-8">Opening Hours</h3>
          <div className="space-y-6 mb-10">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <Calendar className="text-primary-600" size={20} />
                <span className="font-medium text-slate-700">Mon - Fri</span>
              </div>
              <span className="font-bold text-slate-900">8:00 AM - 8:00 PM</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <Calendar className="text-primary-600" size={20} />
                <span className="font-medium text-slate-700">Sat - Sun</span>
              </div>
              <span className="font-bold text-slate-900">10:00 AM - 4:00 PM</span>
            </div>
            <div className="bg-primary-50 p-6 rounded-2xl border border-primary-100">
              <div className="flex items-start gap-4">
                <div className="bg-white p-2 rounded-lg text-primary-600 shadow-sm">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 mb-1">Emergency Service</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Available 24/7 for urgent dental issues. Call our emergency hotline.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Link to="/book-appointment" className="btn-primary w-full group">
            Schedule Appointment
            <Calendar className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
