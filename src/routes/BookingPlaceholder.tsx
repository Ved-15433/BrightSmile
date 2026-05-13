import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export const BookingPlaceholder = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center bg-slate-50"
    >
      <div className="max-w-2xl w-full text-center">
        <div className="w-24 h-24 bg-primary-100 rounded-3xl flex items-center justify-center text-primary-600 mx-auto mb-10 shadow-inner">
          <Calendar size={48} />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">
          Phase 2: Booking Flow <br />
          <span className="text-gradient">Coming Soon</span>
        </h1>
        <p className="text-slate-600 text-lg mb-10 leading-relaxed">
          We're currently building a premium, multi-step appointment booking experience. 
          The routing architecture is ready and waiting for the next phase of development!
        </p>
        
        <div className="inline-flex items-center gap-6 p-6 bg-white rounded-3xl shadow-sm border border-slate-100 mb-10">
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 bg-accent-50 rounded-full flex items-center justify-center text-accent-600">
              <Clock size={20} />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase">Step 1</span>
          </div>
          <div className="w-12 h-px bg-slate-100" />
          <div className="flex flex-col items-center gap-2 opacity-30">
            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
              <Calendar size={20} />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase">Step 2</span>
          </div>
          <div className="w-12 h-px bg-slate-100" />
          <div className="flex flex-col items-center gap-2 opacity-30">
            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
              <Calendar size={20} />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase">Step 3</span>
          </div>
        </div>

        <div>
          <Link to="/" className="btn-secondary group">
            <ArrowLeft className="mr-2 w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Back to Landing Page
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
