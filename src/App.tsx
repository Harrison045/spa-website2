import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Shop } from './pages/Shop';
import { Booking } from './pages/Booking';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';
import { TreatmentDetail } from './pages/TreatmentDetail';
import { ProductDetail } from './pages/ProductDetail';
import { ScrollToTop } from './components/utils/ScrollToTop';
import { LoadingScreen } from './components/ui/LoadingScreen';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} {...({ key: location.pathname } as any)}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/treatments/:id" element={<TreatmentDetail />} />
        <Route path="/shop/:id" element={<ProductDetail />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <Router>
      <ScrollToTop />
      <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />
      <div className={`min-h-screen flex flex-col bg-spa-cream text-spa-text font-sans transition-opacity duration-700 ${isLoading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <Navbar />
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}
