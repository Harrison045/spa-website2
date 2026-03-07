import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { treatments } from '../data/treatments';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Eye } from 'lucide-react';

export function Home() {
  const { addToCart } = useCart();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop"
            alt="Spa relaxation"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl text-white font-serif mb-6 leading-tight"
          >
            Awaken Your <br className="hidden md:block" /> Inner Radiance
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-spa-sand font-light mb-10 max-w-2xl mx-auto"
          >
            A sanctuary of tranquility and rejuvenation. Discover bespoke treatments and curated products for a holistic wellness journey.
          </motion.p>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link to="/booking">
              <Button size="lg" className="w-full sm:w-auto bg-white text-spa-text hover:bg-spa-sand">
                Book a Treatment
              </Button>
            </Link>
            <Link to="/shop">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-spa-text">
                Shop Collection
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-24 px-6 md:px-12 bg-spa-cream"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="aspect-[3/4] overflow-hidden rounded-t-full">
              <img
                src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=2070&auto=format&fit=crop"
                alt="Spa interior"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-spa-blush rounded-full -z-10" />
          </div>
          <div className="order-1 md:order-2 space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif text-spa-text">The Lumina Philosophy</h2>
            <p className="text-spa-text-muted leading-relaxed text-lg">
              We believe that true beauty stems from a foundation of holistic wellness. Our treatments are designed not just to enhance your physical appearance, but to restore balance to your mind and spirit.
            </p>
            <p className="text-spa-text-muted leading-relaxed text-lg">
              Using only the finest organic ingredients and advanced therapeutic techniques, our expert practitioners tailor every experience to your unique needs.
            </p>
            <Link to="/about" className="inline-block mt-4">
              <Button variant="outline">Discover Our Story</Button>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Services Preview */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-24 px-6 md:px-12 bg-spa-beige"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-spa-text mb-6">Signature Treatments</h2>
            <p className="text-spa-text-muted max-w-2xl mx-auto text-lg">
              Curated experiences designed to transport you to a state of profound relaxation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {treatments.map((service) => (
              <Link to={`/treatments/${service.id}`} key={service.id} className="group cursor-pointer">
                <div className="aspect-[4/5] overflow-hidden mb-6 relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <span className="text-white uppercase tracking-widest text-sm font-medium border-b border-white pb-1">View Details</span>
                  </div>
                </div>
                <h3 className="text-2xl font-serif text-spa-text mb-3">{service.title}</h3>
                <p className="text-spa-text-muted text-sm leading-relaxed">{service.shortDesc}</p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/booking">
              <Button>View All Services</Button>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Featured Products */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-24 px-6 md:px-12 bg-spa-cream"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-spa-text mb-6">The Apothecary</h2>
              <p className="text-spa-text-muted max-w-xl text-lg">
                Extend your spa experience at home with our curated collection of botanical skincare and wellness essentials.
              </p>
            </div>
            <Link to="/shop">
              <Button variant="outline">Shop All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product) => (
              <div key={product.id} className="group relative text-center">
                <div className="aspect-square overflow-hidden mb-6 bg-spa-beige p-8 relative rounded-2xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Overlay Buttons */}
                  <div className="absolute inset-x-4 bottom-4 flex flex-col gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <Button 
                      onClick={() => addToCart(product, 1)}
                      className="w-full bg-white text-spa-text hover:bg-spa-sand py-2 h-10 text-[10px] uppercase tracking-widest flex items-center justify-center shadow-lg"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 mr-2" />
                      Add to Cart
                    </Button>
                    <Link 
                      to={`/shop/${product.id}`}
                      className="w-full bg-spa-text text-white hover:bg-spa-text/90 py-2 h-10 text-[10px] uppercase tracking-widest flex items-center justify-center shadow-lg rounded-md transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 mr-2" />
                      View Details
                    </Link>
                  </div>
                </div>
                <h4 className="font-serif text-lg text-spa-text mb-2">{product.name}</h4>
                <p className="text-spa-text-muted text-sm">{product.price}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Client Testimonials */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-24 px-6 md:px-12 bg-spa-beige"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-spa-text mb-6">Client Experiences</h2>
            <p className="text-spa-text-muted max-w-2xl mx-auto text-lg">
              Read what our guests have to say about their time at Lumina.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "An absolute oasis in the city. The Holistic Massage melted away months of stress. I left feeling completely renewed and centered.",
                author: "Sarah Jenkins"
              },
              {
                quote: "The Radiance Facial is transformative. The esthetician was incredibly knowledgeable, and the organic products smelled divine. My skin has never looked better.",
                author: "Emily Chen"
              },
              {
                quote: "From the moment you walk in, the atmosphere is pure tranquility. Every detail is thoughtfully curated for relaxation. A truly five-star experience.",
                author: "Michael Thompson"
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="bg-spa-cream p-10 rounded-2xl shadow-sm border border-spa-sand/50 text-center flex flex-col justify-center"
              >
                <div className="text-spa-green mb-6 flex justify-center space-x-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <svg key={star} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <p className="text-spa-text-muted italic leading-relaxed mb-6 flex-grow">"{testimonial.quote}"</p>
                <p className="font-serif text-spa-text text-lg">— {testimonial.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
