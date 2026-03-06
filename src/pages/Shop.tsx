import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { ShoppingBag } from 'lucide-react';

const products = [
  { id: 1, name: 'Nourishing Body Oil', category: 'Body Care', price: '$48', img: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1953&auto=format&fit=crop' },
  { id: 2, name: 'Rosewater Mist', category: 'Face Care', price: '$32', img: 'https://images.unsplash.com/photo-1615397323754-6c1981273516?q=80&w=1974&auto=format&fit=crop' },
  { id: 3, name: 'Purifying Clay Mask', category: 'Face Care', price: '$55', img: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=1964&auto=format&fit=crop' },
  { id: 4, name: 'Calming Bath Salts', category: 'Bath', price: '$28', img: 'https://images.unsplash.com/photo-1614859324967-bdfce2611e40?q=80&w=1974&auto=format&fit=crop' },
  { id: 5, name: 'Hydrating Serum', category: 'Face Care', price: '$85', img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974&auto=format&fit=crop' },
  { id: 6, name: 'Exfoliating Scrub', category: 'Body Care', price: '$42', img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1974&auto=format&fit=crop' },
  { id: 7, name: 'Lavender Essential Oil', category: 'Aromatherapy', price: '$24', img: 'https://images.unsplash.com/photo-1608528577891-eb055944f2e7?q=80&w=1974&auto=format&fit=crop' },
  { id: 8, name: 'Silk Sleep Mask', category: 'Accessories', price: '$35', img: 'https://images.unsplash.com/photo-1584942368913-b98b22a56246?q=80&w=1974&auto=format&fit=crop' },
];

const categories = ['All', 'Face Care', 'Body Care', 'Bath', 'Aromatherapy', 'Accessories'];

export function Shop() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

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
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-serif text-spa-text mb-6">The Apothecary</h1>
          <p className="text-spa-text-muted text-lg max-w-2xl mx-auto">
            Curated botanical skincare and wellness essentials to extend your spa experience at home.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm uppercase tracking-widest transition-colors ${
                activeCategory === cat
                  ? 'bg-spa-green text-white'
                  : 'bg-spa-beige text-spa-text hover:bg-spa-sand'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group relative">
              <div className="aspect-[4/5] overflow-hidden bg-spa-beige mb-6 relative">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <button className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-white text-spa-text px-6 py-3 text-xs uppercase tracking-widest flex items-center shadow-lg hover:bg-spa-sand">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Add to Cart
                </button>
              </div>
              <div className="text-center">
                <p className="text-xs text-spa-text-muted uppercase tracking-widest mb-2">{product.category}</p>
                <h3 className="font-serif text-xl text-spa-text mb-2">{product.name}</h3>
                <p className="text-spa-text-muted">{product.price}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination (Mock) */}
        <div className="mt-24 flex justify-center space-x-2">
          <button className="w-10 h-10 flex items-center justify-center border border-spa-green text-spa-green bg-transparent hover:bg-spa-green hover:text-white transition-colors">1</button>
          <button className="w-10 h-10 flex items-center justify-center border border-spa-sand text-spa-text bg-transparent hover:bg-spa-sand transition-colors">2</button>
          <button className="w-10 h-10 flex items-center justify-center border border-spa-sand text-spa-text bg-transparent hover:bg-spa-sand transition-colors">3</button>
        </div>
      </div>
    </motion.div>
  );
}
