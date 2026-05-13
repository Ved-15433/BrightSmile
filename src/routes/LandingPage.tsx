import { motion } from 'framer-motion';
import { Hero } from '../components/sections/Hero';
import { Services } from '../components/sections/Services';
import { Testimonials } from '../components/sections/Testimonials';
import { Contact } from '../components/sections/Contact';

export const LandingPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="overflow-x-hidden"
    >
      <Hero />
      <Services />
      
      {/* About Section - Inline for simplicity in Phase 1 */}
      <section id="about" className="section-padding grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="order-2 md:order-1 relative">
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden aspect-square shadow-2xl">
            <img src="https://images.unsplash.com/photo-1576091160550-2173bdb999ef?auto=format&fit=crop&q=80&w=1000" alt="Clinic Interior" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent-100 rounded-[2rem] -z-10 rotate-12" />
        </div>
        <div className="order-1 md:order-2">
          <span className="text-primary-600 font-bold tracking-widest text-xs uppercase mb-3 inline-block">About Our Clinic</span>
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-8 leading-tight">
            Advanced Dental Care <br />
            <span className="text-gradient">For Your Family</span>
          </h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            With over 15 years of experience, our clinic has been a leader in providing high-quality dental care. We believe that every patient deserves a personalized experience that addresses their unique needs and concerns.
          </p>
          <div className="space-y-4 mb-10">
            {['Experienced Specialists', 'Patient-First Philosophy', 'Latest Medical Technology', 'Comfortable Environment'].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <span className="font-medium text-slate-800">{item}</span>
              </div>
            ))}
          </div>
          <button className="btn-secondary">Learn More About Us</button>
        </div>
      </section>

      <Testimonials />
      <Contact />
    </motion.div>
  );
};
