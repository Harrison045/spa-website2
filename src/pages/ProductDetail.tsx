import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../components/ui/Button';
import { products } from '../data/products';
import { useEffect, useState } from 'react';
import { ShoppingBag, ChevronRight, Star, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'features' | 'usage' | 'ingredients'>('features');
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  
  const product = products.find((p) => p.id === id);

  useEffect(() => {
    if (!product) {
      navigate('/shop');
    }
    window.scrollTo(0, 0);
  }, [product, navigate]);

  if (!product) return null;

  const tabs = [
    { id: 'features', label: 'Key Features' },
    { id: 'usage', label: 'How to Use' },
    { id: 'ingredients', label: 'Ingredients' },
  ] as const;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-32 pb-24 px-6 md:px-12 bg-spa-cream"
    >
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-sm text-spa-text-muted mb-12">
          <Link to="/" className="hover:text-spa-text transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/shop" className="hover:text-spa-text transition-colors">The Apothecary</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-spa-text">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Image Section */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square bg-white rounded-3xl overflow-hidden shadow-sm border border-spa-sand/30 p-12"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain mix-blend-multiply"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-8 left-8">
              <span className="px-4 py-1.5 bg-spa-beige text-spa-text text-xs uppercase tracking-widest rounded-full">
                {product.category}
              </span>
            </div>
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <div className="mb-8">
              <div className="flex items-center space-x-1 text-spa-sand mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-current" />
                ))}
                <span className="text-spa-text-muted text-sm ml-2">(12 Reviews)</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif text-spa-text mb-4">{product.name}</h1>
              <p className="text-3xl font-light text-spa-text mb-8">{product.price}</p>
              <p className="text-spa-text-muted text-lg leading-relaxed mb-10">
                {product.description}
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-8 mb-12">
              <div className="flex items-center space-x-6">
                <div className="flex items-center border border-spa-sand rounded-full px-4 py-2">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center text-spa-text-muted hover:text-spa-text"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-spa-text-muted hover:text-spa-text"
                  >
                    +
                  </button>
                </div>
                <Button 
                  onClick={() => addToCart(product, quantity)}
                  className="flex-grow h-14 text-base tracking-widest uppercase"
                >
                  <ShoppingBag className="w-5 h-5 mr-3" />
                  Add to Cart
                </Button>
              </div>
            </div>

            {/* Detailed Info Tabs */}
            <div className="mt-auto">
              <div className="flex border-b border-spa-sand/50 mb-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-4 px-2 text-sm uppercase tracking-widest font-medium transition-all relative ${
                      activeTab === tab.id ? 'text-spa-text' : 'text-spa-text-muted hover:text-spa-text'
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-spa-green"
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="min-h-[200px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="text-spa-text-muted leading-relaxed"
                  >
                    {activeTab === 'features' && (
                      <ul className="space-y-4">
                        {product.features.map((feature, i) => (
                          <li key={i} className="flex items-start">
                            <span className="w-1.5 h-1.5 rounded-full bg-spa-sand mt-2 mr-3 shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                    {activeTab === 'usage' && (
                      <p>{product.usage}</p>
                    )}
                    {activeTab === 'ingredients' && (
                      <p className="text-sm italic tracking-wide">{product.ingredients}</p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Back Button */}
        <div className="mt-24 pt-12 border-t border-spa-sand/30 text-center">
          <Link 
            to="/shop" 
            className="inline-flex items-center text-spa-text-muted hover:text-spa-text transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
            Back to Collection
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
