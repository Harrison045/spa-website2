import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-32 pb-24 px-6 md:px-12 bg-spa-cream"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-serif text-spa-text mb-6">Get in Touch</h1>
          <p className="text-spa-text-muted text-lg max-w-2xl mx-auto">
            We're here to assist you with bookings, product inquiries, or any questions you may have.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 shadow-sm border border-spa-sand/50 rounded-2xl">
            <h2 className="text-3xl font-serif text-spa-text mb-8">Send a Message</h2>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-spa-text-muted">First Name</label>
                  <input type="text" className="w-full border-b border-spa-sand py-2 focus:outline-none focus:border-spa-green bg-transparent transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-spa-text-muted">Last Name</label>
                  <input type="text" className="w-full border-b border-spa-sand py-2 focus:outline-none focus:border-spa-green bg-transparent transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-spa-text-muted">Email Address</label>
                <input type="email" className="w-full border-b border-spa-sand py-2 focus:outline-none focus:border-spa-green bg-transparent transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-spa-text-muted">Subject</label>
                <select className="w-full border-b border-spa-sand py-2 focus:outline-none focus:border-spa-green bg-transparent transition-colors text-spa-text">
                  <option value="">Select a subject</option>
                  <option value="booking">Booking Inquiry</option>
                  <option value="product">Product Question</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-spa-text-muted">Message</label>
                <textarea rows={5} className="w-full border-b border-spa-sand py-2 focus:outline-none focus:border-spa-green bg-transparent transition-colors resize-none" />
              </div>
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-spa-beige rounded-full flex items-center justify-center text-spa-green">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl text-spa-text">Visit Us</h3>
                <p className="text-spa-text-muted leading-relaxed">
                  123 Serenity Lane,<br />
                  Wellness District,<br />
                  CA 90210
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-spa-beige rounded-full flex items-center justify-center text-spa-green">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl text-spa-text">Hours</h3>
                <p className="text-spa-text-muted leading-relaxed">
                  Mon - Fri: 9am - 8pm<br />
                  Sat - Sun: 10am - 6pm
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-spa-beige rounded-full flex items-center justify-center text-spa-green">
                  <Phone className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl text-spa-text">Call Us</h3>
                <p className="text-spa-text-muted leading-relaxed">
                  +1 (555) 123-4567<br />
                  <span className="text-sm italic">Available during business hours</span>
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-spa-beige rounded-full flex items-center justify-center text-spa-green">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl text-spa-text">Email Us</h3>
                <p className="text-spa-text-muted leading-relaxed">
                  hello@luminaspa.com<br />
                  bookings@luminaspa.com
                </p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-spa-sand rounded-2xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
                alt="Map location"
                className="w-full h-full object-cover opacity-60 mix-blend-multiply"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg flex items-center text-sm font-medium text-spa-text">
                  <MapPin className="w-4 h-4 mr-2 text-spa-green" /> View on Google Maps
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
