import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import goldTexture from "@/assets/gold-texture.jpg";

const materials = [
  {
    id: "gold",
    title: "Oro Macizo 18K",
    subtitle: "La Base de la Eternidad",
    description: "Todas nuestras piezas están elaboradas con oro macizo de 18K. Este material noble proporciona una base atemporal y una durabilidad excepcional. Su tono rico y cálido es el sello distintivo de TwentyXsevenCompany, asegurando que cada joya mantenga su valor y belleza por generaciones.",
    image: goldTexture,
  },
  {
    id: "stones",
    title: "Piedras Preciosas",
    subtitle: "Brillo Obtenido Éticamente",
    description: "Cada diamante y piedra preciosa es seleccionado a mano por nuestros maestros gemólogos. Vamos más allá de la clasificación estándar, buscando piedras con fuego y carácter excepcionales. Solo el 1% superior de las gemas obtenidas de manera ética cumplen con nuestros estándares para su inclusión en una pieza de Aura.",
    image: "https://images.unsplash.com/photo-1599643478524-fb66f70a00ea?q=80&w=2000&auto=format&fit=crop", // High-quality diamond/gem texture
  }
];

export const MaterialsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress through the entire section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Parallax for the massive background text
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  // Subtle opacity fade for background color
  const bgOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative bg-background">
      {/* Background transitioning element */}
      <motion.div
        className="absolute inset-0 bg-forest-dark pointer-events-none"
        style={{ opacity: bgOpacity }}
      />

      {/* Organic glow shapes behind everything */}
      <motion.div
        className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] bg-gold/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen"
        style={{ opacity: bgOpacity, y: useTransform(scrollYProgress, [0, 1], [0, 200]) }}
      />
      <motion.div
        className="absolute bottom-[20%] left-[5%] w-[30vw] h-[30vw] bg-gold/15 rounded-full blur-[120px] pointer-events-none mix-blend-screen"
        style={{ opacity: bgOpacity, y: useTransform(scrollYProgress, [0, 1], [0, -150]) }}
      />

      {/* Massive Parallax Typography */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
        <motion.div
          style={{ y: yText, opacity: bgOpacity }}
          className="whitespace-nowrap font-serif text-[20vw] leading-[0.8] text-gold/5 tracking-tighter select-none mix-blend-overlay"
        >
          MATERIALES PUROS
        </motion.div>
      </div>

      {/* Sticky Content Container */}
      <div className="relative h-[200vh]"> {/* 200vh gives enough scroll distance for 2 items */}
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <div className="container mx-auto px-6 lg:px-12 relative z-10 w-full">

            {/* We will map through materials and crossfade them based on scroll progress */}
            {materials.map((mat, index) => {
              // Calculate opacity ranges based on index (0 to 1 progress)
              // 2 items means item 0 is visible from 0 to 0.5, item 1 from 0.5 to 1
              const startFadeIn = index === 0 ? 0 : 0.4;
              const fullVisible = index === 0 ? 0.2 : 0.6;
              const startFadeOut = index === 0 ? 0.4 : 0.8;
              const endFadeOut = index === 0 ? 0.6 : 1;

              const opacity = useTransform(
                scrollYProgress,
                [startFadeIn, fullVisible, startFadeOut, endFadeOut],
                [0, 1, 1, 0]
              );

              const yContent = useTransform(
                scrollYProgress,
                [startFadeIn, fullVisible, startFadeOut, endFadeOut],
                [50, 0, 0, -50]
              );

              return (
                <motion.div
                  key={mat.id}
                  style={{ opacity, y: yContent, pointerEvents: index === 0 ? 'auto' : 'none' }}
                  className="absolute inset-0 flex items-center"
                >
                  <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center w-full">

                    {/* Text Content */}
                    <div className="order-2 lg:order-1 text-gold relative z-10">
                      <h4 className="font-sans text-xs uppercase tracking-[0.4em] mb-6 text-gold/60">
                        {mat.subtitle}
                      </h4>
                      <h3 className="font-serif text-5xl lg:text-7xl mb-8 leading-[1.1] tracking-tight">
                        {mat.title}
                      </h3>
                      <p className="text-gold/70 text-lg lg:text-xl leading-loose max-w-lg font-light">
                        <span className="float-left text-6xl leading-[0.8] mr-3 font-serif text-gold/40">{mat.description.charAt(0)}</span>
                        {mat.description.substring(1)}
                      </p>
                      <div className="mt-8 flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                        <span className="text-gold text-sm uppercase tracking-widest font-medium">Todas nuestras piezas llevan oro</span>
                      </div>
                    </div>

                    {/* Image Area */}
                    <div className="order-1 lg:order-2 relative h-[40vh] lg:h-[70vh] w-full group">
                      <div className="absolute inset-0 rounded-t-full rounded-b-[3rem] overflow-hidden border border-gold/10">
                        <img
                          src={mat.image}
                          alt={mat.title}
                          className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-105"
                        />
                        {/* Film grain and gradient over image */}
                        <div className="absolute inset-0 bg-forest-dark/20 mix-blend-overlay" />
                        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/30 to-transparent opacity-80" />
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
};
