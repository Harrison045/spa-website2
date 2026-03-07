import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';

import { Link } from 'react-router-dom';
import { products } from '../data/products';

const categories = ['All', 'Face Care', 'Body Care', 'Bath', 'Aromatherapy', 'Accessories'];

export function Shop() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { addToCart } = useCart();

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
            <div key={product.id} className="group relative block">
              <div className="aspect-[4/5] overflow-hidden bg-spa-beige mb-6 relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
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
