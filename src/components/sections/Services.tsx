import { motion } from 'framer-motion';
import { Sparkles, HeartPulse, Shield, Smartphone, Smile, ArrowRight } from 'lucide-react';

export const Services = () => {
  const services = [
    {
      title: "General Dentistry",
      description: "Comprehensive care including cleanings, fillings, and routine exams for overall health.",
      icon: <Smile className="w-8 h-8" />,
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      title: "Cosmetic Procedures",
      description: "Smile makeovers, veneers, and bonding to give you the perfect look you've always wanted.",
      icon: <Sparkles className="w-8 h-8" />,
      color: "bg-purple-50 text-purple-600 border-purple-100",
    },
    {
      title: "Orthodontics",
      description: "Modern aligners and braces customized to straighten your teeth with minimal discomfort.",
      icon: <Smartphone className="w-8 h-8" />,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
    {
      title: "Dental Implants",
      description: "Durable and natural-looking tooth replacements that restore both function and aesthetics.",
      icon: <HeartPulse className="w-8 h-8" />,
      color: "bg-orange-50 text-orange-600 border-orange-100",
    },
    {
      title: "Emergency Care",
      description: "Same-day appointments for urgent dental issues to provide immediate relief and care.",
      icon: <Shield className="w-8 h-8" />,
      color: "bg-red-50 text-red-600 border-red-100",
    },
    {
      title: "Pediatric Dentistry",
      description: "Gentle and fun dental care specifically designed for children's unique needs.",
      icon: <Smile className="w-8 h-8" />,
      color: "bg-sky-50 text-sky-600 border-sky-100",
    }
  ];

  return (
    <section id="services" className="section-padding bg-slate-50/50">
      <div className="text-center mb-16">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary-600 font-bold tracking-widest text-xs uppercase mb-3 inline-block"
        >
          Our Services
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl mb-6 text-slate-900"
        >
          Professional Care For <br />
          <span className="text-gradient">Every Patient</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 max-w-2xl mx-auto"
        >
          We offer a full range of dental services to ensure the best possible results for our patients' oral health and smile.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border ${service.color} group-hover:scale-110 transition-transform duration-300`}>
              {service.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              {service.description}
            </p>
            <button className="flex items-center gap-2 text-sm font-bold text-primary-600 hover:text-primary-700 transition-colors">
              Learn More
              <ArrowRight size={16} />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
