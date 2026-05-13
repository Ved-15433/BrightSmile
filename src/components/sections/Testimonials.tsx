import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

export const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Graphic Designer",
      content: "I've never felt so comfortable at a dentist before. The team is professional, and the atmosphere is very calming. My smile has never looked better!",
      avatar: "https://i.pravatar.cc/150?u=sarah",
    },
    {
      name: "Michael Chen",
      role: "Software Engineer",
      content: "The technology they use is incredible. My entire procedure was painless, and the results were beyond what I expected. Highly recommend BrightSmile!",
      avatar: "https://i.pravatar.cc/150?u=michael",
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Manager",
      content: "Exceptional service from the front desk to the dental chair. They explained everything clearly and made me feel like family. Simply the best.",
      avatar: "https://i.pravatar.cc/150?u=emily",
    }
  ];

  return (
    <section id="testimonials" className="section-padding overflow-hidden">
      <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
        <div className="max-w-2xl">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-primary-600 font-bold tracking-widest text-xs uppercase mb-3 inline-block"
          >
            Testimonials
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl text-slate-900"
          >
            What Our Patients <br />
            <span className="text-gradient">Say About Us</span>
          </motion.h2>
        </div>
        <div className="hidden md:flex gap-1 text-yellow-400">
          {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" />)}
          <span className="ml-2 text-slate-900 font-bold text-lg">4.9/5 Rating</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-10 relative"
          >
            <Quote className="absolute top-8 right-8 text-primary-100 w-12 h-12 -z-10" />
            <div className="flex gap-1 text-yellow-400 mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-slate-600 italic mb-8 leading-relaxed">
              "{testimonial.content}"
            </p>
            <div className="flex items-center gap-4">
              <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full border-2 border-primary-50" />
              <div>
                <h4 className="font-bold text-slate-900 leading-none mb-1">{testimonial.name}</h4>
                <span className="text-xs text-slate-500">{testimonial.role}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
