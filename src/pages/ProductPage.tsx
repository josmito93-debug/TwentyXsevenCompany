import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MessageCircle, Heart, Share2 } from "lucide-react";
import { getProductById } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const WHATSAPP_NUMBER = "584241510404";

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = getProductById(id || "");
  const [buyerName, setBuyerName] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("Delivery");
  const [braceletColor, setBraceletColor] = useState("");
  const [gender, setGender] = useState("");
  const [selectedImage, setSelectedImage] = useState(product?.image || "");

  const handleWhatsAppCheckout = () => {
    if (!buyerName.trim()) {
      alert("Por favor, ingrese su nombre para continuar.");
      return;
    }

    if (!gender) {
      alert("Por favor, seleccione si es para hombre o mujer.");
      return;
    }

    if (!braceletColor) {
      alert("Por favor, seleccione el color de la pulsera.");
      return;
    }

    const message = `Hola! Me gustaría preguntar por el precio y disponibilidad de: *${product?.name}*.
    
*Detalles del pedido:*
- *Nombre:* ${buyerName}
- *Para:* ${gender}
- *Color de pulsera:* ${braceletColor}
- *Método de entrega:* ${deliveryMethod}

Por favor, indíquenme el precio y los pasos a seguir. ¡Gracias!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, "_blank");
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl text-foreground mb-4">Producto no encontrado</h1>
          <Button variant="goldOutline" onClick={() => navigate("/")}>
            Volver al Inicio
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 lg:pt-32">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm uppercase tracking-widest">Volver al Catálogo</span>
          </motion.button>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 pb-20">
            <div className="flex flex-col gap-6">
              {/* Main Product Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative aspect-[3/4] bg-secondary/30 overflow-hidden rounded-2xl glow-border"
              >
                {/* Floating Gold Orbs */}
                <motion.div
                  className="gold-orb"
                  style={{ top: '10%', right: '-20%' }}
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="gold-orb"
                  style={{ bottom: '10%', left: '-20%' }}
                  animate={{ opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                />

                <img
                  key={selectedImage}
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-2xl transition-opacity duration-500 animate-in fade-in"
                />

                {/* Animated gold corner accents */}
                <motion.div
                  className="absolute top-4 left-4 w-16 h-16"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-gold to-transparent rounded-full" />
                  <div className="absolute top-0 left-0 w-0.5 h-full bg-gradient-to-b from-gold to-transparent rounded-full" />
                </motion.div>
                <motion.div
                  className="absolute bottom-4 right-4 w-16 h-16"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                >
                  <div className="absolute bottom-0 right-0 w-full h-0.5 bg-gradient-to-l from-gold to-transparent rounded-full" />
                  <div className="absolute bottom-0 right-0 w-0.5 h-full bg-gradient-to-t from-gold to-transparent rounded-full" />
                </motion.div>
              </motion.div>

              {/* Gallery Thumbnails */}
              {product.gallery && product.gallery.length > 1 && (
                <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
                  {product.gallery.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(img)}
                      className={`relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden snap-start transition-all duration-300 border-2 ${selectedImage === img ? 'border-gold opacity-100 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                    >
                      <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details - Sticky Right Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex flex-col lg:sticky lg:top-32 lg:h-[calc(100vh-8rem)] overflow-y-auto hide-scrollbar pb-10"
            >
              {/* Category */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-4 mb-4"
              >
                <div className="w-8 h-px bg-gold" />
                <span className="text-gold text-xs uppercase tracking-[0.3em]">
                  {product.category}
                </span>
              </motion.div>

              {/* Name */}
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-tight">
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-2 mb-8">
                <span className="font-serif text-3xl text-gold">Precio: Consultar por WhatsApp</span>
              </div>

              {/* Description */}
              <p className="text-foreground/70 text-lg leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Material */}
              <div className="mb-8 pb-8 border-b border-border/50">
                <span className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                  Materiales
                </span>
                <span className="text-foreground">{product.material}</span>
              </div>

              {/* Details */}
              <div className="mb-10">
                <span className="text-xs uppercase tracking-widest text-muted-foreground mb-4 block">
                  Detalles
                </span>
                <ul className="space-y-3">
                  {product.details.map((detail, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-center gap-3 text-foreground/80"
                    >
                      <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                      {detail}
                    </motion.li>
                  ))}
                </ul>
              </div>

                  {/* WhatsApp Form (Luxurious Design) */}
              <div className="mb-10 mt-8">
                <div className="mb-8 p-4 bg-gold/5 border border-gold/20 rounded-xl">
                  <p className="text-gold text-sm font-serif italic text-center">
                    "Todas nuestras piezas están elaboradas con oro auténtico de 18K, garantizando una joya eterna de la más alta calidad."
                  </p>
                </div>
                <h3 className="text-xl font-serif text-foreground mb-8 flex items-center gap-3">
                  <div className="w-8 h-px bg-gold" />
                  Consultar Disponibilidad
                </h3>

                <div className="space-y-8">
                  {/* Name Input */}
                  <div className="relative group pt-4">
                    <input
                      type="text"
                      id="buyerName"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="peer w-full bg-transparent border-b border-border/50 px-0 py-2 text-foreground focus:outline-none focus:border-gold transition-colors placeholder-transparent"
                      placeholder="Nombre Completo"
                      required
                    />
                    <label
                      htmlFor="buyerName"
                      className="absolute left-0 top-0 text-sm uppercase tracking-widest text-muted-foreground transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted-foreground/60 peer-focus:top-0 peer-focus:text-sm peer-focus:text-gold"
                    >
                      Nombre Completo *
                    </label>
                  </div>

                  {/* Gender Selection */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-4">
                      ¿Para quién es?
                    </label>
                    <div className="grid grid-cols-2 gap-3 mb-8">
                      {["Mujer", "Hombre"].map((g) => (
                        <button
                          key={g}
                          onClick={() => setGender(g)}
                          className={`relative px-4 py-3 text-sm transition-all overflow-hidden ${gender === g
                            ? "text-gold"
                            : "text-foreground/60 hover:text-foreground"
                            }`}
                        >
                          <span className="relative z-10">{g}</span>
                          <div className={`absolute bottom-0 left-0 h-full w-full border border-border/30 transition-all duration-300 ${gender === g ? 'border-gold bg-gold/5' : 'bg-transparent'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bracelet Color Selection */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-4">
                      Color de Pulsera
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {["Roja", "Negra", "Marrón Cuero", "Nylon"].map((color) => (
                        <button
                          key={color}
                          onClick={() => setBraceletColor(color)}
                          className={`relative px-4 py-3 text-sm transition-all overflow-hidden ${braceletColor === color
                            ? "text-gold"
                            : "text-foreground/60 hover:text-foreground"
                            }`}
                        >
                          <span className="relative z-10">{color}</span>
                          {/* Animated background line */}
                          <div className={`absolute bottom-0 left-0 h-full w-full border border-border/30 transition-all duration-300 ${braceletColor === color ? 'border-gold bg-gold/5' : 'bg-transparent'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Method */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-4">
                      Método de Entrega
                    </label>
                    <div className="flex gap-4">
                      {["Delivery", "Pick Up"].map((method) => (
                        <button
                          key={method}
                          onClick={() => setDeliveryMethod(method)}
                          className={`flex-1 relative py-4 transition-all overflow-hidden tracking-widest uppercase text-sm ${deliveryMethod === method
                            ? "text-gold"
                            : "text-foreground/60 hover:text-foreground"
                            }`}
                        >
                          <span className="relative z-10">{method}</span>
                          <div className={`absolute bottom-0 left-0 h-full w-full border border-border/30 transition-all duration-300 ${deliveryMethod === method ? 'border-gold bg-gold/5' : 'bg-transparent'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full">
                <Button
                  onClick={handleWhatsAppCheckout}
                  className="rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:shadow-[0_0_30px_rgba(37,211,102,0.6)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 px-8 py-6 h-auto text-base sm:text-lg font-medium flex-1"
                >
                  {/* Custom WhatsApp Icon SVG */}
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 flex-shrink-0">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Consultar por WhatsApp
                </Button>

                <div className="flex gap-4">
                  <Button variant="luxury" size="icon" className="w-14 h-14 rounded-full border-border/50">
                    <Heart className="w-5 h-5 text-foreground/70" />
                  </Button>
                  <Button variant="luxury" size="icon" className="w-14 h-14 rounded-full border-border/50">
                    <Share2 className="w-5 h-5 text-foreground/70" />
                  </Button>
                </div>
              </div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-border/50"
              >
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <span className="w-2 h-2 bg-gold rounded-full" />
                  Devoluciones a 30 días
                </div>
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <span className="w-2 h-2 bg-gold rounded-full" />
                  Auténtico Oro de 18K
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductPage;
