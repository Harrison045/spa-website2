import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-spa-text text-spa-cream py-16 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="text-3xl font-serif tracking-widest text-spa-cream">
            LUMINA
          </Link>
          <p className="text-spa-sand/80 text-sm leading-relaxed max-w-xs">
            A sanctuary of tranquility and rejuvenation. Discover your inner glow with our bespoke treatments and curated products.
          </p>
        </div>

        {/* Links */}
        <div className="space-y-6">
          <h4 className="font-serif text-lg tracking-wider text-spa-beige">Explore</h4>
          <ul className="space-y-3 text-sm text-spa-sand/80">
            <li><Link to="/about" className="hover:text-spa-green-light transition-colors">Our Story</Link></li>
            <li><Link to="/booking" className="hover:text-spa-green-light transition-colors">Treatments</Link></li>
            <li><Link to="/shop" className="hover:text-spa-green-light transition-colors">Shop Products</Link></li>
            <li><Link to="/faq" className="hover:text-spa-green-light transition-colors">FAQ & Policies</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-6">
          <h4 className="font-serif text-lg tracking-wider text-spa-beige">Contact</h4>
          <ul className="space-y-3 text-sm text-spa-sand/80">
            <li>123 Serenity Lane, Wellness District</li>
            <li>hello@luminaspa.com</li>
            <li>+1 (555) 123-4567</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-6">
          <h4 className="font-serif text-lg tracking-wider text-spa-beige">Newsletter</h4>
          <p className="text-spa-sand/80 text-sm">Subscribe for exclusive offers and wellness tips.</p>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="bg-transparent border-b border-spa-sand/30 py-2 px-1 text-sm focus:outline-none focus:border-spa-green-light w-full text-spa-cream placeholder:text-spa-sand/50 transition-colors"
            />
            <button type="submit" className="ml-4 text-spa-green-light hover:text-white transition-colors">
              <Mail className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </form>
          <div className="flex space-x-4 pt-4">
            <a href="#" className="text-spa-sand/80 hover:text-spa-green-light transition-colors">
              <Instagram className="w-5 h-5" strokeWidth={1.5} />
            </a>
            <a href="#" className="text-spa-sand/80 hover:text-spa-green-light transition-colors">
              <Facebook className="w-5 h-5" strokeWidth={1.5} />
            </a>
            <a href="#" className="text-spa-sand/80 hover:text-spa-green-light transition-colors">
              <Twitter className="w-5 h-5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-spa-sand/20 text-center text-xs text-spa-sand/60 tracking-widest uppercase">
        &copy; {new Date().getFullYear()} Lumina Spa & Wellness. All rights reserved.
      </div>
    </footer>
  );
}
