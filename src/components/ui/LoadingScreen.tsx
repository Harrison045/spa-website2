import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

/**
 * LoadingScreen component provides a premium, minimalist entrance for the website.
 * It features a staggered letter reveal and a smooth slide-up exit.
 */
export function LoadingScreen({ onLoadingComplete }: { onLoadingComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Artificial delay to ensure the animation feels intentional and "premium"
    const timer = setTimeout(() => {
      setIsVisible(false);
      // Wait for exit animation to finish before notifying parent
      setTimeout(onLoadingComplete, 800);
    }, 2800);

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  const letters = "LUMINA".split("");

  const containerVariants = {
    initial: { opacity: 1 },
    exit: { 
      y: '-100%',
      transition: { 
        duration: 0.8, 
        ease: [0.76, 0, 0.24, 1],
        delay: 0.2
      } 
    }
  };

  const letterVariants = {
    initial: { y: 40, opacity: 0 },
    animate: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        delay: i * 0.1,
        ease: [0.215, 0.61, 0.355, 1],
      }
    }),
  };

  const lineVariants = {
    initial: { scaleX: 0, opacity: 0 },
    animate: {
      scaleX: 1,
      opacity: 0.3,
      transition: {
        duration: 1.5,
        delay: 0.8,
        ease: "easeInOut",
      }
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          variants={containerVariants}
          initial="initial"
          exit="exit"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-spa-cream"
        >
          <div className="relative">
            <div className="flex overflow-hidden mb-4">
              {letters.map((letter, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={letterVariants}
                  initial="initial"
                  animate="animate"
                  className="text-5xl md:text-7xl font-serif text-spa-text tracking-[0.2em]"
                >
                  {letter}
                </motion.span>
              ))}
            </div>
            
            <motion.div
              variants={lineVariants}
              initial="initial"
              animate="animate"
              className="h-[1px] w-full bg-spa-text origin-left"
            />
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="mt-6 text-xs uppercase tracking-[0.5em] text-spa-text-muted text-center"
            >
              Sanctuary for the Senses
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
