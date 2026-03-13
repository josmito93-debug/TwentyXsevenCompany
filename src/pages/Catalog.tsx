import { useState, useMemo, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { products, Product } from "@/data/products";
import { Button } from "@/components/ui/button";

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
    const navigate = useNavigate();
    const ref = useRef<HTMLDivElement>(null);
    const isTouch = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (isTouch || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
            onClick={() => navigate(`/product/${product.id}`)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={!isTouch ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d"
            } : undefined}
            className={`group relative cursor-pointer ${!isTouch ? 'perspective-1000' : ''}`}
        >
            <div
                className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-secondary shadow-soft transition-shadow duration-500 hover:shadow-elegant"
                style={!isTouch ? { transform: "translateZ(30px)" } : undefined}
            >
                {/* Image with subtle zoom */}
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* Film Grain overlay */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.08%22/%3E%3C/svg%3E')] mix-blend-overlay pointer-events-none" />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Animated Gold Border */}
                <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-gold/30 transition-colors duration-500" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6" style={!isTouch ? { transform: "translateZ(50px)" } : undefined}>
                    <motion.p
                        className="text-cream font-serif text-xl mb-2 line-clamp-1 group-hover:text-gold transition-colors duration-300"
                    >
                        {product.name}
                    </motion.p>
                    <div className="flex items-center justify-between">
                        <span className="text-gold font-sans font-medium text-sm tracking-wide">
                            Consultar Precio
                        </span>
                        <div className="overflow-hidden">
                            <motion.span
                                className="text-gold-light text-xs uppercase tracking-[0.2em] inline-block font-semibold"
                                initial={{ y: 20, opacity: 0 }}
                                whileHover={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.3 }}
                            >
                                Descubrir →
                            </motion.span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Catalog = () => {
    const navigate = useNavigate();
    const [filter, setFilter] = useState("Todos");

    const categories = useMemo(() => {
        const cats = new Set(products.map(p => p.category));
        return ["Todos", ...Array.from(cats)].sort();
    }, []);

    const filteredProducts = useMemo(() => {
        if (filter === "Todos") return products;
        return products.filter(p => p.category === filter);
    }, [filter]);

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Header />

            <main className="flex-grow pt-24 lg:pt-32 pb-20">
                <div className="container mx-auto px-6 lg:px-12">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-12 text-center"
                    >
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
                            Nuestro Catálogo
                        </h1>
                        <p className="text-foreground/70 max-w-2xl mx-auto">
                            Explora nuestras piezas de lujo elaboradas a mano, meticulosamente diseñadas para brindar elegancia y belleza atemporal.
                        </p>
                    </motion.div>

                    {/* Filters - Infinite Auto-scrolling Marquee */}
                    <div className="relative z-20 mb-20 w-full overflow-hidden py-4" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
                        <div
                            className="flex w-max animate-marquee hover:[animation-play-state:paused]"
                        >
                            <div className="flex gap-3 pr-3">
                                {categories.map((cat) => (
                                    <Button
                                        key={`set1-${cat}`}
                                        variant={filter === cat ? "gold" : "outline"}
                                        onClick={() => setFilter(cat)}
                                        className="rounded-full px-6 flex-shrink-0 shadow-sm transition-transform hover:scale-105"
                                    >
                                        {cat}
                                    </Button>
                                ))}
                            </div>
                            <div className="flex gap-3 pr-3" aria-hidden="true">
                                {categories.map((cat) => (
                                    <Button
                                        key={`set2-${cat}`}
                                        variant={filter === cat ? "gold" : "outline"}
                                        onClick={() => setFilter(cat)}
                                        className="rounded-full px-6 flex-shrink-0 shadow-sm transition-transform hover:scale-105"
                                    >
                                        {cat}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Grid wrapper with padding to prevent overlap */}
                    <div className="relative z-10 mt-[160px] pt-12 sm:mt-12 sm:pt-12 border-t border-border/20">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12 lg:gap-x-8 lg:gap-y-16" style={{ perspective: "1000px" }}>
                            {filteredProducts.map((product, index) => (
                                <ProductCard key={product.id} product={product} index={index} />
                            ))}
                        </div>
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="text-center py-20 text-muted-foreground">
                            No se encontraron productos en esta categoría.
                        </div>
                    )}

                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Catalog;
