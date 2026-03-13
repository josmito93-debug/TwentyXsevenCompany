import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/logo.jpg";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Colecciones", href: "/catalog" },
  { label: "Nosotros", href: "/#artisans" },
  { label: "Contacto", href: "/#contact" },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Determine if we should hide or show the header based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHidden(true); // Scrolling down, hide it
      } else {
        setIsHidden(false); // Scrolling up, show it
      }

      // Determine background transparency based on raw scroll position
      setIsScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: isHidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${isScrolled || isMobileMenuOpen
          ? "bg-background/85 backdrop-blur-xl border-b border-border/50 shadow-sm"
          : "bg-transparent border-b border-transparent"
          }`}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <nav className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <img
                src={logo}
                alt="TwentyXsevenCompany"
                className="h-10 w-10 object-contain rounded-full"
              />
              <span className="font-serif text-lg lg:text-xl tracking-wide text-foreground group-hover:text-gold transition-colors duration-300">
                TwentyXsevenCompany
              </span>
            </a>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="link-elegant text-sm font-sans tracking-widest uppercase text-foreground/80 hover:text-foreground transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Button variant="hero" size="default" onClick={() => navigate("/catalog")}>
                Catálogo
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="w-6 h-0.5 bg-foreground block"
              />
              <motion.span
                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-6 h-0.5 bg-foreground block"
              />
              <motion.span
                animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="w-6 h-0.5 bg-foreground block"
              />
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu - Full Screen Experience (Moved outside motion.header to avoid transform containment) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.2 } }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 top-[80px] z-40 bg-background/95 backdrop-blur-2xl md:hidden overflow-y-auto"
            style={{ position: 'fixed' }}
          >
            <div className="container mx-auto px-6 py-12 min-h-full flex flex-col justify-center">
              <ul className="flex flex-col gap-10 items-center text-center">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => {
                        setIsMobileMenuOpen(false);
                        if (link.href.startsWith("/")) {
                          e.preventDefault();
                          navigate(link.href);
                        }
                      }}
                      className="text-3xl font-serif tracking-widest text-foreground hover:text-gold transition-colors block py-2"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
                <motion.li
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: navLinks.length * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-sm mt-8"
                >
                  <Button variant="hero" size="lg" className="w-full text-lg shadow-gold" onClick={() => {
                    navigate("/catalog");
                    setIsMobileMenuOpen(false);
                  }}>
                    Catálogo
                  </Button>
                </motion.li>
              </ul>
            </div>

            {/* Decorative element for mobile menu */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold opacity-50 font-serif text-sm tracking-widest uppercase"
            >
              TwentyXsevenCompany
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
