import { Globe, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-primary-600 p-2 rounded-xl">
              <div className="w-5 h-5 bg-white rounded-full" />
            </div>
            <span className="font-sans text-xl font-bold text-white tracking-tight">
              Bright<span className="text-primary-500">Smile</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            Providing premium dental care with cutting-edge technology and a patient-first approach. Your smile, our priority.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary-400 transition-colors"><Globe size={20} /></a>
            <a href="#" className="hover:text-primary-400 transition-colors"><Globe size={20} /></a>
            <a href="#" className="hover:text-primary-400 transition-colors"><Globe size={20} /></a>
            <a href="#" className="hover:text-primary-400 transition-colors"><Globe size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#services" className="hover:text-primary-400 transition-colors">Services</a></li>
            <li><a href="#about" className="hover:text-primary-400 transition-colors">About Us</a></li>
            <li><a href="#testimonials" className="hover:text-primary-400 transition-colors">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-primary-400 transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Our Services</h4>
          <ul className="space-y-4 text-sm">
            <li>Check-ups & Cleaning</li>
            <li>Teeth Whitening</li>
            <li>Dental Implants</li>
            <li>Orthodontics</li>
            <li>Emergency Dentistry</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-primary-500" />
              123 Smile Ave, Dental City, DC 20001
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-primary-500" />
              (555) 123-4567
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-primary-500" />
              hello@brightsmile.com
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800 flex flex-col md:row items-center justify-between gap-4 text-xs">
        <p>&copy; {new Date().getFullYear()} BrightSmile Dental Clinic. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
