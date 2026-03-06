import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'When should I arrive for my appointment?',
    answer: 'We recommend arriving at least 15 minutes prior to your scheduled appointment time. This allows you to check in, change into a robe, and begin relaxing in our lounge before your treatment begins.',
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'We require a minimum of 24 hours notice to cancel or reschedule an appointment without penalty. Cancellations made with less than 24 hours notice will be charged 50% of the service fee. No-shows will be charged the full amount.',
  },
  {
    question: 'What should I wear?',
    answer: 'Wear whatever is comfortable. Upon arrival, you will be provided with a plush robe and slippers. During treatments, our therapists are trained in proper draping techniques to ensure your privacy and comfort at all times.',
  },
  {
    question: 'Can I request a specific therapist?',
    answer: 'Absolutely. If you have a preference for a specific therapist or a male/female practitioner, please let us know when booking your appointment. We will do our best to accommodate your request based on availability.',
  },
  {
    question: 'Do you offer gift certificates?',
    answer: 'Yes, we offer elegantly packaged gift certificates for specific services or monetary amounts. They can be purchased online or at our spa reception.',
  },
  {
    question: 'Are your products organic?',
    answer: 'We are committed to using high-quality, natural, and organic products whenever possible. Our signature Lumina line is 100% botanical and cruelty-free. If you have specific allergies, please inform us prior to your treatment.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-serif text-spa-text mb-6">FAQ & Policies</h1>
          <p className="text-spa-text-muted text-lg max-w-2xl mx-auto">
            Everything you need to know to prepare for your Lumina experience.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-spa-sand/50 bg-white rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <h3 className="font-serif text-xl text-spa-text pr-8">{faq.question}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-spa-green transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-spa-text-muted leading-relaxed border-t border-spa-sand/20 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Additional Policies */}
        <div className="mt-24 bg-spa-beige p-8 md:p-12 rounded-3xl">
          <h2 className="text-3xl font-serif text-spa-text mb-8 text-center">Spa Etiquette</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-spa-text">Quiet Environment</h3>
              <p className="text-spa-text-muted leading-relaxed text-sm">
                To maintain a peaceful atmosphere for all guests, we ask that you silence your mobile devices upon entering the spa and keep conversations to a whisper in the relaxation areas.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-spa-text">Health Conditions</h3>
              <p className="text-spa-text-muted leading-relaxed text-sm">
                Please advise us of any health conditions, allergies, or injuries when booking your appointment. This ensures we can customize your treatment for your safety and comfort.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-spa-text">Age Requirements</h3>
              <p className="text-spa-text-muted leading-relaxed text-sm">
                Spa guests must be 16 years of age or older. Guests ages 16-17 must have a parent or guardian present in the room during the treatment.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-spa-text">Gratuity</h3>
              <p className="text-spa-text-muted leading-relaxed text-sm">
                Gratuity is not included in the price of our services. While entirely at your discretion, a 15-20% tip is customary for excellent service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
