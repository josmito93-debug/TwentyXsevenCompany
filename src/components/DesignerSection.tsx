import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import designerImage from "/adrim.jpeg";

export const DesignerSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="artisans" ref={ref} className="section-luxury bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold" />
            <span className="text-gold text-xs uppercase tracking-[0.3em]">
              Artesano Maestro
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
            El Artista
          </h2>
        </motion.div>

        {/* Designer Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="flex flex-col sm:flex-row items-start gap-8">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="relative"
            >
              <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden border-2 border-gold/30">
                <img
                  src={designerImage}
                  alt="Arían - Maestro Artesano"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-3 border border-gold/20 rounded-full border-dashed"
              />
            </motion.div>

            {/* Info */}
            <div className="flex-1">
              <h4 className="font-serif text-2xl lg:text-3xl text-gold mb-3">
                Arían
              </h4>
              <p className="text-foreground/70 leading-relaxed text-lg">
                Arían es la mente creativa y el corazón detrás de cada una de nuestras piezas. Con una dedicación excepcional al detalle y un compromiso inquebrantable con la calidad, transforma materiales nobles en símbolos de elegancia y protección. Su pasión por el arte de la orfebrería se refleja en cada pulsera terminada a mano.
              </p>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.8, duration: 1 }}
                className="w-24 h-px bg-gold mt-8 origin-left"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
