import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { products } from "@/data/products";

const CollectionCard = ({
  product,
  index,
}: {
  product: typeof products[0];
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const navigate = useNavigate();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
      onClick={() => navigate(`/product/${product.id}`)}
      className="group relative overflow-hidden cursor-pointer rounded-2xl glow-border"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary rounded-2xl">
        {/* Animated Gold Shimmer */}
        <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 gold-shimmer rounded-2xl" />

        {/* Floating Gold Orb */}
        <div
          className="gold-orb opacity-0 group-hover:opacity-60 transition-opacity duration-700"
          style={{ top: '20%', right: '-10%' }}
        />

        {/* Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-70 group-hover:opacity-85 transition-opacity duration-500 rounded-2xl" />

        {/* Animated Gold Border */}
        <motion.div
          className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gold/50 transition-all duration-500"
          style={{
            boxShadow: 'inset 0 0 0 0 hsl(43 67% 52% / 0)'
          }}
          whileHover={{
            boxShadow: 'inset 0 0 30px -10px hsl(43 67% 52% / 0.3)'
          }}
        />

        {/* Product Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <motion.p
            className="text-foreground font-serif text-lg mb-1"
            initial={{ y: 10, opacity: 0.8 }}
            whileHover={{ y: 0, opacity: 1 }}
          >
            {product.name}
          </motion.p>
          <div className="flex items-center justify-between">
            <motion.span
              className="text-gold font-serif text-lg"
              animate={{
                textShadow: ['0 0 0px hsl(43 67% 52% / 0)', '0 0 10px hsl(43 67% 52% / 0.5)', '0 0 0px hsl(43 67% 52% / 0)']
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              Consultar Precio
            </motion.span>
            <motion.span
              className="text-gold text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300"
              initial={{ x: -10 }}
              whileHover={{ x: 0 }}
            >
              Ver →
            </motion.span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const CollectionSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const navigate = useNavigate();

  // Show first 6 products
  const displayProducts = products.slice(0, 6);

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="section-luxury bg-background relative overflow-hidden"
    >
      {/* Background floating orbs */}
      <div className="gold-orb" style={{ top: '10%', left: '5%', opacity: 0.3 }} />
      <div className="gold-orb" style={{ bottom: '20%', right: '10%', opacity: 0.2, animationDelay: '2s' }} />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              className="w-12 h-px bg-gold"
              animate={{
                boxShadow: ['0 0 0px hsl(43 67% 52%)', '0 0 10px hsl(43 67% 52%)', '0 0 0px hsl(43 67% 52%)']
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-gold text-xs uppercase tracking-[0.3em]">
              Destacados
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
            Colección Luxury
          </h2>
        </motion.div>

        {/* Collection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayProducts.map((product, index) => (
            <CollectionCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex justify-center mt-16"
        >
          <button
            onClick={() => navigate("/catalog")}
            className="group flex items-center gap-4 text-foreground hover:text-gold transition-colors duration-300 bg-transparent border-none cursor-pointer"
          >
            <span className="font-serif text-xl">Ver Todas las Piezas</span>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-gold"
            >
              →
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
