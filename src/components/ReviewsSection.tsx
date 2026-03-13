import { motion } from "framer-motion";

const reviews = [
    { text: "Me encantó la pulsera, la calidad es increíble. Totalmente recomendada.", author: "María G." },
    { text: "El servicio de delivery fue súper rápido y la presentación espectacular.", author: "Carlos R." },
    { text: "Piezas hermosas y elegantes. Se notan los detalles en cada acabado.", author: "Ana P." },
    { text: "Atención impecable por WhatsApp, me ayudaron a elegir el regalo perfecto.", author: "José L." },
    { text: "Compré el collar de inicial y es mi nuevo favorito de todos los días.", author: "Elena M." },
    { text: "Excelente calidad, el material no se oscurece y brilla muchísimo.", author: "Sofía T." },
    { text: "Lujoso y delicado. Un empaque precioso digno de un buen regalo.", author: "Daniela F." },
    { text: "La mejor compra que he hecho. ¡Tienen diseños exclusivos y modernos!", author: "Luis C." },
    { text: "Totalmente enamorada de mi set de pulseras rojas. ¡Bellísimas!", author: "Valeria A." },
    { text: "Recomendados 100%. Las joyas son exactamente como se ven en fotos.", author: "Miguel H." },
];

export const ReviewsSection = () => {
    // Dividimos las reseñas en dos líneas para el carrusel
    const line1 = reviews.slice(0, 5);
    const line2 = reviews.slice(5, 10);

    return (
        <section className="py-24 bg-background overflow-hidden relative border-t border-border/20">
            <div className="container mx-auto px-6 lg:px-12 mb-12 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center justify-center gap-4 mb-4">
                        <div className="w-12 h-px bg-gold" />
                        <span className="text-gold text-xs uppercase tracking-[0.3em]">
                            Testimonios
                        </span>
                        <div className="w-12 h-px bg-gold" />
                    </div>
                    <h2 className="font-serif text-3xl md:text-5xl text-foreground">
                        Lo que dicen nuestros clientes
                    </h2>
                </motion.div>
            </div>

            <div className="relative w-full" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
                {/* Line 1 - scroll left */}
                <div className="flex w-max animate-marquee mb-6 hover:[animation-play-state:paused]">
                    <div className="flex gap-6 pr-6">
                        {line1.map((review, i) => (
                            <div key={`l1-${i}`} className="w-80 md:w-96 flex-shrink-0 bg-secondary/30 p-8 rounded-2xl border border-border/20">
                                <div className="text-gold mb-4 flex gap-1">
                                    {"★★★★★"}
                                </div>
                                <p className="text-foreground/80 italic mb-4 leading-relaxed">"{review.text}"</p>
                                <div className="font-sans text-xs uppercase tracking-widest text-gold-light mt-auto">
                                    — {review.author}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-6 pr-6" aria-hidden="true">
                        {line1.map((review, i) => (
                            <div key={`l1-dup-${i}`} className="w-80 md:w-96 flex-shrink-0 bg-secondary/30 p-8 rounded-2xl border border-border/20">
                                <div className="text-gold mb-4 flex gap-1">
                                    {"★★★★★"}
                                </div>
                                <p className="text-foreground/80 italic mb-4 leading-relaxed">"{review.text}"</p>
                                <div className="font-sans text-xs uppercase tracking-widest text-gold-light mt-auto">
                                    — {review.author}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Line 2 - scroll right */}
                <div className="flex w-max animate-marquee hover:[animation-play-state:paused] [animation-duration:35s] [animation-direction:reverse]">
                    <div className="flex gap-6 pl-6">
                        {line2.map((review, i) => (
                            <div key={`l2-${i}`} className="w-80 md:w-96 flex-shrink-0 bg-secondary/10 p-8 rounded-2xl border border-border/20">
                                <div className="text-gold mb-4 flex gap-1">
                                    {"★★★★★"}
                                </div>
                                <p className="text-foreground/80 italic mb-4 leading-relaxed">"{review.text}"</p>
                                <div className="font-sans text-xs uppercase tracking-widest text-gold-light mt-auto">
                                    — {review.author}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-6 pl-6" aria-hidden="true">
                        {line2.map((review, i) => (
                            <div key={`l2-dup-${i}`} className="w-80 md:w-96 flex-shrink-0 bg-secondary/10 p-8 rounded-2xl border border-border/20">
                                <div className="text-gold mb-4 flex gap-1">
                                    {"★★★★★"}
                                </div>
                                <p className="text-foreground/80 italic mb-4 leading-relaxed">"{review.text}"</p>
                                <div className="font-sans text-xs uppercase tracking-widest text-gold-light mt-auto">
                                    — {review.author}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
