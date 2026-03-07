import { motion } from 'motion/react';

export function About() {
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
          <h1 className="text-5xl md:text-7xl font-serif text-spa-text mb-6">Our Story</h1>
          <p className="text-spa-text-muted text-lg max-w-2xl mx-auto">
            A journey into wellness, balance, and the art of self-care.
          </p>
        </div>

        {/* Mission Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32"
        >
          <div className="order-2 md:order-1 space-y-8">
            <h2 className="text-4xl font-serif text-spa-text">The Vision</h2>
            <p className="text-spa-text-muted leading-relaxed text-lg">
              Founded in 2018, Lumina was born from a desire to create a sanctuary amidst the chaos of modern life. We believe that true beauty is a reflection of inner harmony.
            </p>
            <p className="text-spa-text-muted leading-relaxed text-lg">
              Our mission is to provide transformative experiences that nurture the body, calm the mind, and uplift the spirit. Every treatment is a ritual, carefully crafted to guide you back to your center.
            </p>
            <div className="pt-6 border-t border-spa-sand">
              <p className="font-serif text-xl italic text-spa-text">
                "We don't just treat the skin; we tend to the soul."
              </p>
              <p className="text-sm text-spa-text-muted mt-2 uppercase tracking-widest">— Elena Rostova, Founder</p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="aspect-[4/5] overflow-hidden rounded-bl-[100px]">
              <img
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop"
                alt="Spa founder"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-spa-beige py-24 px-8 md:px-16 rounded-3xl mb-32"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-spa-text mb-6">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Purity', desc: 'We source only the highest quality, ethically harvested organic ingredients for our treatments and products.' },
              { title: 'Intention', desc: 'Every touch, every scent, and every sound in our spa is designed with purpose to promote deep healing.' },
              { title: 'Expertise', desc: 'Our practitioners are masters of their craft, continuously trained in both ancient traditions and modern techniques.' },
            ].map((value, i) => (
              <div key={i} className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-spa-green-light/20 rounded-full flex items-center justify-center text-spa-green">
                  <span className="font-serif text-2xl">{i + 1}</span>
                </div>
                <h3 className="text-2xl font-serif text-spa-text">{value.title}</h3>
                <p className="text-spa-text-muted leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl font-serif text-spa-text mb-12 text-center">The Sanctuary</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop" alt="Gallery 1" className="w-full aspect-square object-cover rounded-tl-3xl" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=2070&auto=format&fit=crop" alt="Gallery 2" className="w-full aspect-[3/4] object-cover row-span-2" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=1974&auto=format&fit=crop" alt="Gallery 3" className="w-full aspect-[3/4] object-cover row-span-2" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop" alt="Gallery 4" className="w-full aspect-square object-cover rounded-tr-3xl" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1953&auto=format&fit=crop" alt="Gallery 5" className="w-full aspect-square object-cover rounded-bl-3xl" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1615397323754-6c1981273516?q=80&w=1974&auto=format&fit=crop" alt="Gallery 6" className="w-full aspect-square object-cover rounded-br-3xl" referrerPolicy="no-referrer" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
