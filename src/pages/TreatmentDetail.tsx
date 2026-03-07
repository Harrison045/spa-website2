import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { treatments } from '../data/treatments';
import { useEffect } from 'react';

export function TreatmentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const treatment = treatments.find((t) => t.id === id);

  useEffect(() => {
    if (!treatment) {
      navigate('/booking');
    }
    window.scrollTo(0, 0);
  }, [treatment, navigate]);

  if (!treatment) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-24"
    >
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={treatment.image}
            alt={treatment.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-block py-1 px-4 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-xs uppercase tracking-widest mb-6"
          >
            {treatment.category}
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-4xl md:text-6xl text-white font-serif mb-6"
          >
            {treatment.title}
          </motion.h1>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex items-center justify-center gap-8 text-white/90 text-sm md:text-base font-light"
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-spa-sand" />
              {treatment.duration}
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-spa-sand" />
              {treatment.price}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 px-6 md:px-12 bg-spa-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-1" />
          
          <div className="lg:col-span-6 space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif text-spa-text">The Experience</h2>
              <p className="text-spa-text-muted leading-relaxed text-lg">
                {treatment.fullDesc}
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-serif text-spa-text">Key Benefits</h2>
              <ul className="space-y-4">
                {treatment.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-4 text-spa-text-muted">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-spa-sand shrink-0" />
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit self-start">
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-spa-sand/50 space-y-8">
              <div className="text-center">
                <h3 className="text-sm uppercase tracking-widest text-spa-text-muted mb-2">Pricing starting from</h3>
                <p className="text-4xl font-serif text-spa-text">{treatment.price.split(' / ')[0]}</p>
              </div>
              
              <div className="space-y-4">
                <Link to="/booking">
                  <Button size="lg" className="w-full">Book This Treatment</Button>
                </Link>
                <Link to="/">
                  <Button variant="outline" size="lg" className="w-full">Back to Home</Button>
                </Link>
              </div>
              
              <div className="pt-6 border-t border-spa-beige text-center">
                <p className="text-sm text-spa-text-muted">
                  Questions? Call us at <span className="text-spa-text font-medium">(555) 123-4567</span>
                </p>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-1" />
        </div>
      </section>

      {/* Suggested Treatments / Footer CTA */}
      <section className="py-24 px-6 md:px-12 bg-spa-beige border-t border-spa-sand/30">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-serif text-spa-text italic">Ready for complete tranquility?</h2>
          <p className="text-spa-text-muted text-lg leading-relaxed">
            Our expert therapists are dedicated to providing a personalized journey of rejuvenation tailored specifically to your needs.
          </p>
          <div className="pt-4">
            <Link to="/booking">
              <Button size="lg">Explore All Services</Button>
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
