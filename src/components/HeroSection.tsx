import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-jewelry.jpg";

// Magnetic Button Component
const MagneticButton = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;
  return (
    <motion.div
      style={{ position: "relative" }}
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
};

export const HeroSection = () => {
  const ref = useRef(null);
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Create a parallax effect by moving the background up slightly slower than the scroll
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <motion.div
        style={{ y, opacity }}
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 w-full h-[120%]"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
        <img
          src={heroImage}
          alt="Luxury 18K Gold Jewelry Collection"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-12 hidden lg:block">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-foreground/30 font-serif text-sm tracking-widest rotate-[-90deg] origin-left"
        >
          Hecho por Artesanos
        </motion.div>
      </div>

      {/* Decorative Gold Lines */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute left-8 top-1/3 w-px h-32 bg-gradient-to-b from-transparent via-gold to-transparent origin-top hidden lg:block"
      />

      {/* Hero Content with faster Parallax scroll to diverge from background */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]) }}
        className="container mx-auto px-6 lg:px-12 relative z-20 pointer-events-auto"
      >
        <div className="max-w-2xl">
          {/* Decorative accent */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="text-gold text-2xl">//</span>
          </motion.div>

          {/* Main Headline - Staggered Split Text */}
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.15, delayChildren: 0.4 } },
              hidden: {},
            }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] text-foreground mb-6"
          >
            <motion.span variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }} className="block">Joyería y</motion.span>
            <motion.span variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }} className="block">Pulseras de</motion.span>
            <motion.span variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }} className="block text-gold">lujo oro 18K</motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-foreground/70 text-lg md:text-xl font-sans font-light max-w-md mb-8 leading-relaxed"
          >
            Descubre nuestra exclusiva colección donde cada pieza está meticulosamente elaborada con <span className="text-gold font-medium">oro auténtico de 18K</span>.
          </motion.p>

          {/* Signature */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex items-center gap-6 mb-10"
          >
            <span className="font-serif italic text-2xl text-gold/80">por Arían</span>
          </motion.div>

          {/* CTA Button with Magnetic effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="pt-4 inline-block"
          >
            <MagneticButton>
              <Button onClick={() => navigate('/catalog')} variant="hero" size="xl" className="shadow-elegant w-full md:w-auto relative overflow-hidden group">
                <span className="relative z-10">Catálogo</span>
                <span className="absolute inset-0 z-0 bg-gold-dark transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </Button>
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-xs uppercase tracking-widest text-foreground/50">Deslizar</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-10 bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  );
};
