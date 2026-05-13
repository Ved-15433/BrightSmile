import { motion } from 'framer-motion';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Star, ShieldCheck, Clock } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-primary-50 to-transparent opacity-50 rounded-l-full blur-3xl transform translate-x-1/4" />
      <div className="absolute bottom-0 left-0 -z-10 w-64 h-64 bg-accent-50 rounded-full blur-3xl opacity-60 transform -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 text-primary-700 text-sm font-medium mb-6">
            <Star className="w-4 h-4 fill-primary-600" />
            Top Rated Dental Clinic in the City
          </div>
          <h1 className="text-5xl md:text-7xl font-sans font-black text-slate-900 leading-[1.1] mb-6">
            Your Premium Smile <br />
            <span className="text-gradient">Starts Here</span>
          </h1>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-lg">
            Experience world-class dental care with our expert team. We use the latest technology to ensure your treatment is painless, efficient, and perfect.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link to="/book-appointment" className="btn-primary group">
              Book Appointment
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#services" className="btn-secondary">
              View Our Services
            </a>
          </div>

          <div className="grid grid-cols-3 gap-8 border-t border-slate-100 pt-8">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-slate-900">15k+</span>
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Happy Patients</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-slate-900">20+</span>
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Specialists</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-slate-900">99%</span>
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Success Rate</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative"
        >
          {/* Main Hero Image Placeholder - using a styled div with a gradients for now */}
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden aspect-[4/5] bg-gradient-to-br from-primary-200 to-primary-600 shadow-2xl">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center mix-blend-overlay opacity-60" />
            
            {/* Floating Info Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -left-8 glass-card p-4 flex items-center gap-4 max-w-[200px]"
            >
              <div className="bg-green-100 p-2 rounded-lg text-green-600">
                <ShieldCheck size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-900 leading-none">Safe & Clean</span>
                <span className="text-[10px] text-slate-500">ISO Certified</span>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-1/4 -right-8 glass-card p-4 flex items-center gap-4 max-w-[200px]"
            >
              <div className="bg-primary-100 p-2 rounded-lg text-primary-600">
                <Clock size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-900 leading-none">Open Daily</span>
                <span className="text-[10px] text-slate-500">8:00 AM - 8:00 PM</span>
              </div>
            </motion.div>
          </div>

          {/* Decorative Circles */}
          <div className="absolute -top-10 -right-10 w-40 h-40 border-4 border-dashed border-primary-200 rounded-full -z-10 animate-[spin_20s_linear_infinite]" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-accent-200 rounded-full -z-10 blur-2xl opacity-40" />
        </motion.div>
      </div>
    </section>
  );
};
