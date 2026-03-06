import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { Calendar, Clock, User, CheckCircle2 } from 'lucide-react';
import { format, addDays, startOfToday } from 'date-fns';

const services = [
  { id: 's1', name: 'Holistic Massage', duration: '60 min', price: '$120', category: 'Massage' },
  { id: 's2', name: 'Deep Tissue Massage', duration: '90 min', price: '$160', category: 'Massage' },
  { id: 's3', name: 'Radiance Facial', duration: '60 min', price: '$140', category: 'Facial' },
  { id: 's4', name: 'Anti-Aging Facial', duration: '75 min', price: '$180', category: 'Facial' },
  { id: 's5', name: 'Mineral Body Wrap', duration: '90 min', price: '$150', category: 'Body Treatment' },
  { id: 's6', name: 'Aromatherapy Bath', duration: '45 min', price: '$80', category: 'Body Treatment' },
];

const timeSlots = ['09:00 AM', '10:00 AM', '11:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'];

export function Booking() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const today = startOfToday();
  const availableDates = Array.from({ length: 14 }).map((_, i) => addDays(today, i + 1));

  const handleNext = () => setStep(s => Math.min(s + 1, 4));
  const handlePrev = () => setStep(s => Math.max(s - 1, 1));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-32 pb-24 px-6 md:px-12 bg-spa-cream"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif text-spa-text mb-6">Book a Treatment</h1>
          <p className="text-spa-text-muted text-lg max-w-2xl mx-auto">
            Reserve your time for relaxation and rejuvenation.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-between items-center mb-12 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-px bg-spa-sand -z-10" />
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-serif transition-colors ${
                step >= s ? 'bg-spa-green text-white' : 'bg-spa-beige text-spa-text-muted border border-spa-sand'
              }`}>
                {s}
              </div>
              <span className="text-xs uppercase tracking-widest mt-2 text-spa-text-muted hidden sm:block">
                {s === 1 ? 'Service' : s === 2 ? 'Date & Time' : s === 3 ? 'Details' : 'Confirm'}
              </span>
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="bg-white p-8 md:p-12 shadow-sm border border-spa-sand/50 rounded-2xl min-h-[500px]">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-3xl font-serif text-spa-text mb-8">Select a Service</h2>
              <div className="space-y-4">
                {services.map((service) => (
                  <div
                    key={service.id}
                    onClick={() => setSelectedService(service.id)}
                    className={`p-6 border rounded-xl cursor-pointer transition-all ${
                      selectedService === service.id
                        ? 'border-spa-green bg-spa-green/5'
                        : 'border-spa-sand hover:border-spa-green-light'
                    }`}
                  >
                    <div className="flex justify-between items-start sm:items-center flex-col sm:flex-row gap-4">
                      <div>
                        <p className="text-xs text-spa-text-muted uppercase tracking-widest mb-1">{service.category}</p>
                        <h3 className="font-serif text-xl text-spa-text">{service.name}</h3>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-spa-text-muted">
                        <span className="flex items-center"><Clock className="w-4 h-4 mr-2" /> {service.duration}</span>
                        <span className="font-medium text-spa-text">{service.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-3xl font-serif text-spa-text mb-8">Select Date & Time</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="font-serif text-xl mb-4 flex items-center"><Calendar className="w-5 h-5 mr-2 text-spa-green" /> Available Dates</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {availableDates.map((date, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedDate(date)}
                        className={`p-3 text-center rounded-lg border transition-colors ${
                          selectedDate?.getTime() === date.getTime()
                            ? 'bg-spa-green text-white border-spa-green'
                            : 'border-spa-sand hover:border-spa-green-light text-spa-text'
                        }`}
                      >
                        <div className="text-xs uppercase tracking-widest mb-1">{format(date, 'EEE')}</div>
                        <div className="font-serif text-lg">{format(date, 'd')}</div>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-4 flex items-center"><Clock className="w-5 h-5 mr-2 text-spa-green" /> Available Times</h3>
                  {selectedDate ? (
                    <div className="grid grid-cols-2 gap-3">
                      {timeSlots.map((time, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedTime(time)}
                          className={`p-3 text-center rounded-lg border transition-colors ${
                            selectedTime === time
                              ? 'bg-spa-green text-white border-spa-green'
                              : 'border-spa-sand hover:border-spa-green-light text-spa-text'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center text-spa-text-muted border border-dashed border-spa-sand rounded-lg p-6 text-center">
                      Please select a date first to view available times.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-3xl font-serif text-spa-text mb-8">Your Details</h2>
              <form className="space-y-6 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-6">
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
                  <label className="text-xs uppercase tracking-widest text-spa-text-muted">Phone Number</label>
                  <input type="tel" className="w-full border-b border-spa-sand py-2 focus:outline-none focus:border-spa-green bg-transparent transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-spa-text-muted">Special Requests / Notes</label>
                  <textarea rows={3} className="w-full border-b border-spa-sand py-2 focus:outline-none focus:border-spa-green bg-transparent transition-colors resize-none" />
                </div>
              </form>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
              <div className="w-20 h-20 bg-spa-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-spa-green" />
              </div>
              <h2 className="text-4xl font-serif text-spa-text mb-4">Booking Confirmed</h2>
              <p className="text-spa-text-muted text-lg mb-8 max-w-md mx-auto">
                Thank you for choosing Lumina. We have sent a confirmation email with your booking details.
              </p>
              <div className="bg-spa-beige p-6 rounded-xl inline-block text-left mb-8">
                <h3 className="font-serif text-xl mb-4 border-b border-spa-sand pb-2">Booking Summary</h3>
                <ul className="space-y-3 text-spa-text-muted">
                  <li className="flex justify-between gap-8"><span>Service:</span> <span className="text-spa-text font-medium">{services.find(s => s.id === selectedService)?.name}</span></li>
                  <li className="flex justify-between gap-8"><span>Date:</span> <span className="text-spa-text font-medium">{selectedDate ? format(selectedDate, 'MMMM d, yyyy') : ''}</span></li>
                  <li className="flex justify-between gap-8"><span>Time:</span> <span className="text-spa-text font-medium">{selectedTime}</span></li>
                </ul>
              </div>
            </motion.div>
          )}
        </div>

        {/* Navigation */}
        {step < 4 && (
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={step === 1}
              className={step === 1 ? 'opacity-0 pointer-events-none' : ''}
            >
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={
                (step === 1 && !selectedService) ||
                (step === 2 && (!selectedDate || !selectedTime))
              }
            >
              {step === 3 ? 'Confirm Booking' : 'Continue'}
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
