import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Button } from '../ui/Button';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-screen w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-spa-beige flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-spa-text" />
                <h2 className="text-xl font-serif text-spa-text">Your Cart</h2>
                <span className="bg-spa-beige px-2 py-0.5 rounded-full text-xs font-medium text-spa-text-muted">
                  {totalItems}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-spa-beige rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-spa-text-muted" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-grow overflow-y-auto min-h-0 p-6 space-y-8 text-spa-text">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-24 h-24 bg-spa-beige rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-spa-text-muted" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xl font-serif">Your cart is empty</p>
                    <p className="text-spa-text-muted text-sm">
                      Seems like you haven't added anything to your cart yet.
                    </p>
                  </div>
                  <Button variant="outline" onClick={onClose}>
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.product.id} className="flex gap-6">
                    <div className="w-24 h-24 bg-spa-beige rounded-2xl overflow-hidden shrink-0 p-4">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-contain mix-blend-multiply"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-grow flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-serif text-lg leading-tight">{item.product.name}</h3>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-spa-text-muted hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-spa-text-muted text-xs uppercase tracking-widest">
                          {item.product.category}
                        </p>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center border border-spa-sand rounded-full px-2 py-1">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 hover:text-spa-green transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 hover:text-spa-green transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-medium text-spa-text">
                          ${(parseFloat(item.product.price.replace('$', '')) * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-8 bg-spa-beige shrink-0">
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-spa-text-muted">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-spa-text-muted">
                    <span>Shipping</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <div className="pt-4 border-t border-spa-sand flex justify-between items-center">
                    <span className="text-xl font-serif">Total</span>
                    <span className="text-2xl font-serif text-spa-text">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
                <Button className="w-full h-14 text-base uppercase tracking-widest font-medium">
                  Proceed to Checkout
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
