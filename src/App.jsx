import React, { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import { CATEGORIES, INITIAL_PRODUCTS } from "./data/products";

// --- Íconos Nativos en SVG ---
const Heart = ({ size = 20, className = "", fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

const ShoppingBag = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const Instagram = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Star = ({ size = 14, className = "", fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const X = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const ChevronDown = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const ChevronUp = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m18 15-6-6-6 6" />
  </svg>
);

const SlidersHorizontal = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="21" x2="14" y1="4" y2="4" />
    <line x1="10" x2="3" y1="4" y2="4" />
    <line x1="21" x2="12" y1="12" y2="12" />
    <line x1="8" x2="3" y1="12" y2="12" />
    <line x1="21" x2="16" y1="20" y2="20" />
    <line x1="12" x2="3" y1="20" y2="20" />
    <line x1="14" x2="14" y1="2" y2="6" />
    <line x1="8" x2="8" y1="10" y2="14" />
    <line x1="16" x2="16" y1="18" y2="22" />
  </svg>
);

const Leaf = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6" />
  </svg>
);

const Phone = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const STATUS_CONFIG = {
  disponible: {
    label: "Disponible",
    filterLabel: "Disponibles",
    waNote: "Disponible para entrega inmediata",
    cta: "Añadir al carrito",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  bajo_encargo: {
    label: "Bajo encargo",
    filterLabel: "Bajo encargo",
    waNote: "Tejido bajo encargo personalizado",
    cta: "Encargar pieza",
    badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
  },
};

const formatPrice = (price) => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(price);
};

const getWhatsAppLink = (productName) => {
  const phone = "573206940028";
  const text = `Hola Presencia Macramé, me interesa cotizar/comprar: ${productName}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
};

// --- Componente de Reseñas ---
const ReviewSection = ({ productId, reviews, onAddReview }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;
    onAddReview(productId, { author, rating, text });
    setAuthor("");
    setText("");
  };

  return (
    <div className="mt-4 border-t border-vinotinto-oscuro/15 pt-3">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-xs sm:text-sm font-semibold text-vinotinto-oscuro hover:opacity-80 transition py-1"
      >
        <span>Reseñas ({reviews.length})</span>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {isOpen && (
        <div className="mt-3 space-y-3">
          <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
            {reviews.length === 0 ? (
              <p className="text-xs text-gray-500 italic">
                Sé el primero en dejar una reseña.
              </p>
            ) : (
              reviews.map((r) => (
                <div key={r.id} className="bg-[#F2EDE4] p-2.5 rounded-xl text-xs">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-vinotinto-oscuro">
                      {r.author}
                    </span>
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={10}
                          fill={i < r.rating ? "currentColor" : "none"}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700">{r.text}</p>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-crema p-3 rounded-xl border border-vinotinto-oscuro/10 space-y-2"
          >
            <input
              type="text"
              placeholder="Tu nombre"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full text-xs p-2 rounded-lg border border-gray-300 focus:outline-none focus:border-vinotinto-oscuro bg-white"
              required
            />
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-600">Calificación:</span>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="text-xs p-1.5 rounded-lg border border-gray-300 bg-white"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Estrella" : "Estrellas"}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              placeholder="¿Qué tal tu experiencia?"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full text-xs p-2 rounded-lg border border-gray-300 focus:outline-none focus:border-vinotinto-oscuro bg-white resize-none h-14"
              required
            />
            <button
              type="submit"
              className="w-full py-2 bg-vinotinto-oscuro text-crema text-xs font-semibold rounded-lg hover:opacity-90 transition"
            >
              Publicar Reseña
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

// --- Componente de Tarjeta de Producto ---
const ProductCard = ({
  product,
  isFavorite,
  onToggleFavorite,
  reviews,
  onAddReview,
  onAddToCart,
  onOpenLightbox,
}) => {
  const productImages = (product.images || [product.image]).filter(Boolean);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const statusInfo = STATUS_CONFIG[product.status] || STATUS_CONFIG.disponible;
  const reviewCount = reviews.length;
  const avgRating =
    reviewCount > 0
      ? (
          reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) /
          reviewCount
        ).toFixed(1)
      : null;

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) =>
      prev === 0 ? productImages.length - 1 : prev - 1
    );
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) =>
      prev === productImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full border border-[#F2EDE4]">
      <div
        onClick={() =>
          productImages.length > 0 &&
          onOpenLightbox({
            images: productImages,
            index: currentImgIndex,
            title: product.name,
            status: product.status,
          })
        }
        className="relative aspect-[4/5] bg-[#F8F5F0] overflow-hidden group cursor-zoom-in"
      >
        <img
          src={productImages[currentImgIndex] || ""}
          alt={`${product.name} - vista ${currentImgIndex + 1}`}
          className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
        />

        {/* Flechas visibles en móvil y hover en escritorio */}
        {productImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevImage}
              aria-label="Foto anterior"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white text-vinotinto-oscuro p-2 rounded-full shadow-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity z-10"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Siguiente foto"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white text-vinotinto-oscuro p-2 rounded-full shadow-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity z-10"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>

            {/* Puntitos indicadores */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/30 backdrop-blur-xs px-2.5 py-1 rounded-full z-10"
            >
              {productImages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentImgIndex(idx)}
                  aria-label={`Ir a foto ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === currentImgIndex
                      ? "w-4 bg-white"
                      : "w-1.5 bg-white/60 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Botón de Favoritos */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          aria-label="Guardar en favoritos"
          className="absolute top-3 right-3 p-2.5 bg-white/95 backdrop-blur-sm rounded-full shadow hover:scale-110 transition z-10"
        >
          <Heart
            size={18}
            className={isFavorite ? "text-vinotinto-oscuro" : "text-gray-400"}
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>

        {/* Etiqueta de Disponibilidad */}
        <span
          className={`absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full border shadow-xs z-10 ${statusInfo.badgeClass}`}
        >
          {statusInfo.label}
        </span>
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-grow">
        {/* Fila superior: Categoría + Puntuación si tiene reseñas */}
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-vinotinto-oscuro/70">
            {product.category}
          </span>

          {reviewCount > 0 && (
            <span
              className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F2EDE4] text-vinotinto-oscuro shrink-0"
              title={`${avgRating} de 5 (${reviewCount} reseñas)`}
            >
              <Star size={11} fill="currentColor" className="text-amber-500" />
              <span>{avgRating}</span>
              <span className="text-gray-500 font-normal">({reviewCount})</span>
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-vinotinto-oscuro mb-1">
          {product.name}
        </h3>
        <p className="text-xs text-gray-600 line-clamp-2 mb-3 flex-grow">
          {product.description}
        </p>
        <p className="text-xl font-bold text-vinotinto-oscuro mb-4">
          {formatPrice(product.price)}
        </p>

        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="flex items-center justify-center gap-2 w-full py-3 bg-vinotinto-oscuro text-crema rounded-xl font-semibold hover:opacity-90 active:scale-[0.99] transition shadow-sm text-sm"
        >
          <ShoppingBag size={17} />
          {statusInfo.cta}
        </button>

        <ReviewSection
          productId={product.id}
          reviews={reviews}
          onAddReview={onAddReview}
        />
      </div>
    </article>
  );
};

// --- Componente Principal ---
export default function App() {
  const [carrito, setCarrito] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [favorites, setFavorites] = useState([]);
  const [isFavOpen, setIsFavOpen] = useState(false);

  // Multiselección de categorías y estados
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedStatuses, setSelectedStatuses] = useState([]);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const [reviews, setReviews] = useState({});
  const [lightbox, setLightbox] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  // Abrir filtros por defecto en escritorio, ocultos en móvil para no saturar
  useEffect(() => {
    if (window.innerWidth >= 1024) {
      setIsFiltersOpen(true);
    }
  }, []);

  // Cargar reseñas reales guardadas en Supabase
  useEffect(() => {
    const descargarResenas = async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .order("created_at", { ascending: true });

      if (!error && data) {
        const agrupadas = {};
        data.forEach((r) => {
          if (!agrupadas[r.product_id]) {
            agrupadas[r.product_id] = [];
          }
          agrupadas[r.product_id].push({
            id: r.id,
            author: r.author,
            rating: r.rating,
            text: r.text,
          });
        });
        setReviews(agrupadas);
      }
    };

    descargarResenas();
  }, []);

  // Detectar scroll para botón "Volver arriba"
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const mostrarToast = (texto) => {
    setToastMsg(texto);
    setTimeout(() => setToastMsg(""), 2200);
  };

  // Lógica del carrito con cantidades
  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const existente = prev.find((item) => item.id === producto.id);
      if (existente) {
        return prev.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
    mostrarToast(`Añadido: ${producto.name}`);
  };

  const cambiarCantidad = (id, delta) => {
    setCarrito((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad + delta } : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const totalItemsCarrito = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalEstimado = carrito.reduce(
    (acc, item) => acc + item.price * item.cantidad,
    0
  );

  // Mensaje de WhatsApp diferenciando disponibles y bajo encargo
  const enviarPedido = () => {
    if (carrito.length === 0) return;

    let mensaje =
      "¡Hola Presencia Macramé! Quiero realizar el siguiente pedido:\n\n";

    carrito.forEach((item) => {
      const estadoInfo =
        STATUS_CONFIG[item.status] || STATUS_CONFIG.disponible;
      const subtotal = item.price * item.cantidad;
      mensaje += `• ${item.cantidad}x ${item.name} (${formatPrice(subtotal)}) — [${estadoInfo.waNote}]\n`;
    });

    mensaje += `\nTotal estimado: ${formatPrice(totalEstimado)}\n`;
    mensaje +=
      "Quedo atento/a para confirmar tiempos de entrega, detalles y envío.";

    const numero = "573206940028";
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  // Multiselección de filtros
  const toggleCategory = (cat) => {
    if (cat === "Todos") {
      setSelectedCategories([]);
      return;
    }
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const toggleStatus = (statusKey) => {
    setSelectedStatuses((prev) =>
      prev.includes(statusKey)
        ? prev.filter((item) => item !== statusKey)
        : [...prev, statusKey]
    );
  };

  const limpiarFiltros = () => {
    setSelectedCategories([]);
    setSelectedStatuses([]);
  };

  const filteredProducts = INITIAL_PRODUCTS.filter((p) => {
    const matchesCategory =
      selectedCategories.length === 0 || selectedCategories.includes(p.category);
    const itemStatus = p.status || "disponible";
    const matchesStatus =
      selectedStatuses.length === 0 || selectedStatuses.includes(itemStatus);
    return matchesCategory && matchesStatus;
  });

  const favoriteProducts = INITIAL_PRODUCTS.filter((p) =>
    favorites.includes(p.id)
  );

  const toggleFavorite = (productId) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddReview = async (productId, newReview) => {
    const { data, error } = await supabase
      .from("reviews")
      .insert([
        {
          product_id: productId,
          author: newReview.author,
          rating: newReview.rating,
          text: newReview.text,
        },
      ])
      .select();

    if (error) {
      console.error("Detalle del error:", error);
      alert(`No se pudo guardar la reseña: ${error.message}`);
      return;
    }

    const guardada = data?.[0] || { id: Date.now(), ...newReview };

    setReviews((prev) => ({
      ...prev,
      [productId]: [...(prev[productId] || []), guardada],
    }));
    mostrarToast("¡Reseña publicada!");
  };

  const activeFiltersCount =
    selectedCategories.length + selectedStatuses.length;

  return (
    <div className="min-h-screen overflow-x-clip textura-macrame text-gray-800 font-sans pb-20 sm:pb-0">
      {/* Navegación móvil y escritorio */}
      <nav className="sticky top-0 z-40 bg-crema/95 backdrop-blur border-b border-[#F2EDE4] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 h-16 sm:h-20 flex justify-between items-center gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Leaf className="text-vinotinto-oscuro shrink-0" size={24} />
            <span className="text-lg sm:text-2xl font-bold text-vinotinto-oscuro tracking-tight truncate">
              Presencia Macramé
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <a
              href="https://www.instagram.com/presencia.macrame/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-vinotinto-oscuro hover:bg-[#F2EDE4] rounded-full transition flex items-center gap-1.5 font-medium text-sm"
              aria-label="Instagram"
            >
              <Instagram size={20} />
              <span className="hidden md:inline">Instagram</span>
            </a>

            {/* Botón Favoritos */}
            <button
              type="button"
              onClick={() => setIsFavOpen(true)}
              aria-label="Ver favoritos"
              className="relative p-2 text-vinotinto-oscuro hover:bg-[#F2EDE4] rounded-full transition"
            >
              <Heart
                size={21}
                fill={favorites.length > 0 ? "currentColor" : "none"}
              />
              {favorites.length > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-vinotinto-oscuro text-crema text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Botón Carrito */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Ver carrito de compras"
              className="relative flex items-center gap-1.5 px-3 py-2 bg-vinotinto-oscuro text-crema rounded-full text-xs font-semibold hover:opacity-90 transition shadow-xs"
            >
              <ShoppingBag size={17} />
              <span className="hidden sm:inline">Carrito</span>
              {totalItemsCarrito > 0 && (
                <span className="bg-crema text-vinotinto-oscuro text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {totalItemsCarrito}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="py-14 sm:py-20 px-4 text-center textura-vinotinto shadow-inner border-b border-vinotinto-oscuro/30">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4 drop-shadow-sm text-crema-claro">
          Arte hecho nudo a nudo
        </h1>
        <p className="text-crema/90 max-w-xl mx-auto mb-8 text-sm sm:text-base leading-relaxed font-light">
          Piezas únicas tejidas a mano para darle calidez y estilo bohemio a tus
          rincones favoritos.
        </p>
        <button
          type="button"
          onClick={() =>
            document
              .getElementById("catalogo")
              .scrollIntoView({ behavior: "smooth" })
          }
          className="inline-flex items-center gap-2 bg-crema-claro text-vinotinto-oscuro px-7 py-3 rounded-full font-bold text-sm shadow-lg hover:bg-vinotinto hover:text-crema transition-all duration-300"
        >
          Explorar Catálogo <ChevronDown size={16} />
        </button>
      </header>

      {/* Catálogo con menú lateral izquierdo ocultable */}
      <main id="catalogo" className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        {/* Barra de control superior del catálogo */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-vinotinto-oscuro/15">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-vinotinto-oscuro">
              Catálogo
            </h2>
            <p className="text-xs text-gray-600">
              Mostrando {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "pieza" : "piezas"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={limpiarFiltros}
                className="px-3 py-2 rounded-full text-xs font-medium bg-white text-vinotinto-oscuro border border-vinotinto-oscuro/20 hover:bg-[#F2EDE4]"
              >
                Limpiar ({activeFiltersCount})
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsFiltersOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-vinotinto-oscuro text-crema shadow-xs hover:opacity-90 transition"
            >
              <SlidersHorizontal size={15} />
              <span>{isFiltersOpen ? "Ocultar filtros" : "Filtrar"}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          {/* Panel lateral izquierdo de filtros múltiples */}
          {isFiltersOpen && (
            <aside className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 bg-white/95 backdrop-blur-xs rounded-2xl p-5 border border-[#F2EDE4] shadow-xs space-y-6">
              <div className="flex items-center justify-between lg:hidden pb-2 border-b border-gray-100">
                <span className="text-xs font-bold uppercase tracking-wider text-vinotinto-oscuro">
                  Filtros múltiples
                </span>
                <button
                  type="button"
                  onClick={() => setIsFiltersOpen(false)}
                  className="text-xs text-gray-500 underline"
                >
                  Listo
                </button>
              </div>

              {/* Filtro por disponibilidad */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Disponibilidad
                  </span>
                  {selectedStatuses.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedStatuses([])}
                      className="text-[11px] text-vinotinto-oscuro underline"
                    >
                      Todos
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap lg:flex-col gap-1.5">
                  {Object.entries(STATUS_CONFIG).map(([key, cfg]) => {
                    const active = selectedStatuses.includes(key);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleStatus(key)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-medium flex items-center justify-between gap-2 transition ${
                          active
                            ? "bg-vinotinto-oscuro text-crema shadow-xs"
                            : "bg-[#F8F5F0] text-vinotinto-oscuro hover:bg-[#F2EDE4]"
                        }`}
                      >
                        <span>{cfg.filterLabel}</span>
                        <span className="text-[11px] opacity-80">
                          {active ? "✓" : "+"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Filtro por categorías (multiselección) */}
              <div className="space-y-2.5 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Categorías
                  </span>
                  {selectedCategories.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedCategories([])}
                      className="text-[11px] text-vinotinto-oscuro underline"
                    >
                      Limpiar
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap lg:flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleCategory("Todos")}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium text-left transition ${
                      selectedCategories.length === 0
                        ? "bg-vinotinto-oscuro text-crema shadow-xs"
                        : "bg-[#F8F5F0] text-vinotinto-oscuro hover:bg-[#F2EDE4]"
                    }`}
                  >
                    Todas las categorías
                  </button>

                  {CATEGORIES.filter((cat) => cat !== "Todos").map((cat) => {
                    const active = selectedCategories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleCategory(cat)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-medium flex items-center justify-between gap-2 transition ${
                          active
                            ? "bg-vinotinto-oscuro text-crema shadow-xs"
                            : "bg-[#F8F5F0] text-vinotinto-oscuro hover:bg-[#F2EDE4]"
                        }`}
                      >
                        <span>{cat}</span>
                        <span className="text-[11px] opacity-80">
                          {active ? "✓" : "+"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          )}

          {/* Cuadrícula de productos */}
          <div className="flex-1 w-full">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 text-center border border-[#F2EDE4]">
                <p className="text-sm text-gray-600 mb-4">
                  No encontramos piezas con esa combinación de filtros.
                </p>
                <button
                  type="button"
                  onClick={limpiarFiltros}
                  className="px-5 py-2.5 bg-vinotinto-oscuro text-crema text-xs font-semibold rounded-full"
                >
                  Ver todas las piezas
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isFavorite={favorites.includes(product.id)}
                    onToggleFavorite={toggleFavorite}
                    reviews={reviews[product.id] || []}
                    onAddReview={handleAddReview}
                    onAddToCart={agregarAlCarrito}
                    onOpenLightbox={setLightbox}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-vinotinto-oscuro text-crema py-10 mt-16 text-center text-xs space-y-4">
        <div className="flex justify-center items-center gap-2">
          <Leaf size={20} />
          <span className="text-lg font-bold">Presencia Macramé</span>
        </div>
        <p className="text-[#F2EDE4]/80">
          Hecho a mano en Colombia • Envíos a Bogotá y Cali.
        </p>
        <div className="flex justify-center gap-4 pt-2">
          <a
            href="https://www.instagram.com/presencia.macrame/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            <Instagram size={20} />
          </a>
          <a
            href={getWhatsAppLink("información")}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            <Phone size={20} />
          </a>
        </div>
      </footer>

      {/* Notificación sutil al agregar al carrito */}
      {toastMsg && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-gray-900/90 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg pointer-events-none">
          {toastMsg}
        </div>
      )}

      {/* Botón flotante para volver arriba en mobile */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Volver arriba"
          className="fixed bottom-5 left-4 z-40 h-11 w-11 rounded-full bg-white text-vinotinto-oscuro border border-vinotinto-oscuro/20 shadow-lg hover:bg-[#F2EDE4] transition flex items-center justify-center font-bold"
        >
          ↑
        </button>
      )}

      {/* Botón flotante del Carrito */}
      {totalItemsCarrito > 0 && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-5 right-4 z-40 bg-vinotinto-oscuro text-crema px-5 py-3.5 rounded-full font-bold text-xs sm:text-sm shadow-2xl hover:scale-105 transition-all flex items-center gap-2 border-2 border-crema"
        >
          <ShoppingBag size={17} />
          <span>
            Ver Pedido ({totalItemsCarrito}) · {formatPrice(totalEstimado)}
          </span>
        </button>
      )}

      {/* Modal Lateral del Carrito (con cantidades + / -) */}
      {isCartOpen && (
        <div
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-crema h-full shadow-2xl p-5 sm:p-6 flex flex-col justify-between"
          >
            <div className="flex flex-col min-h-0 flex-1">
              <div className="flex justify-between items-center pb-4 border-b border-vinotinto-oscuro/20">
                <h3 className="font-bold text-vinotinto-oscuro text-lg flex items-center gap-2">
                  <ShoppingBag size={20} /> Tu Carrito ({totalItemsCarrito})
                </h3>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="text-gray-500 hover:text-vinotinto-oscuro p-1"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-4 space-y-3 overflow-y-auto pr-1 flex-1">
                {carrito.length === 0 ? (
                  <p className="text-xs text-gray-500 text-center py-12">
                    Tu carrito está vacío. Agrega tus piezas favoritas del
                    catálogo.
                  </p>
                ) : (
                  carrito.map((item) => {
                    const estadoInfo =
                      STATUS_CONFIG[item.status] || STATUS_CONFIG.disponible;
                    return (
                      <div
                        key={item.id}
                        className="flex gap-3 bg-white p-3 rounded-xl border border-gray-100 items-center"
                      >
                        <img
                          src={item.images ? item.images[0] : item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-vinotinto-oscuro truncate">
                            {item.name}
                          </h4>
                          <span
                            className={`inline-block mt-0.5 text-[10px] font-medium px-2 py-0.5 rounded-full border ${estadoInfo.badgeClass}`}
                          >
                            {estadoInfo.label}
                          </span>
                          <p className="text-xs font-semibold text-gray-800 mt-1">
                            {formatPrice(item.price * item.cantidad)}
                          </p>
                        </div>

                        {/* Controles de cantidad */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => cambiarCantidad(item.id, -1)}
                            aria-label="Disminuir cantidad"
                            className="w-8 h-8 rounded-full border border-vinotinto-oscuro/25 text-vinotinto-oscuro font-bold text-sm hover:bg-[#F2EDE4]"
                          >
                            −
                          </button>
                          <span className="text-xs font-bold w-5 text-center">
                            {item.cantidad}
                          </span>
                          <button
                            type="button"
                            onClick={() => cambiarCantidad(item.id, 1)}
                            aria-label="Aumentar cantidad"
                            className="w-8 h-8 rounded-full border border-vinotinto-oscuro/25 text-vinotinto-oscuro font-bold text-sm hover:bg-[#F2EDE4]"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {carrito.length > 0 && (
              <div className="pt-4 border-t border-vinotinto-oscuro/20 space-y-3">
                <div className="flex justify-between items-center text-sm font-bold text-vinotinto-oscuro">
                  <span>Total estimado</span>
                  <span className="text-lg">{formatPrice(totalEstimado)}</span>
                </div>
                <button
                  type="button"
                  onClick={enviarPedido}
                  className="w-full py-3.5 bg-vinotinto-oscuro text-crema text-center text-sm font-bold rounded-xl shadow hover:opacity-90 transition flex justify-center items-center gap-2"
                >
                  Enviar Pedido por WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal Lateral de Favoritos */}
      {isFavOpen && (
        <div
          onClick={() => setIsFavOpen(false)}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-crema h-full shadow-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-vinotinto-oscuro/20">
                <h3 className="font-bold text-vinotinto-oscuro text-lg flex items-center gap-2">
                  <Heart size={20} fill="currentColor" /> Favoritos (
                  {favoriteProducts.length})
                </h3>
                <button
                  type="button"
                  onClick={() => setIsFavOpen(false)}
                  className="text-gray-500 hover:text-vinotinto-oscuro"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-4 space-y-3 max-h-[65vh] overflow-y-auto pr-1">
                {favoriteProducts.length === 0 ? (
                  <p className="text-xs text-gray-500 text-center py-10">
                    No tienes productos guardados todavía.
                  </p>
                ) : (
                  favoriteProducts.map((prod) => (
                    <div
                      key={prod.id}
                      className="flex gap-3 bg-white p-2.5 rounded-xl border border-gray-100 items-center"
                    >
                      <img
                        src={prod.images ? prod.images[0] : prod.image}
                        alt={prod.name}
                        className="w-14 h-14 object-cover rounded-lg shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-vinotinto-oscuro truncate">
                          {prod.name}
                        </h4>
                        <p className="text-xs font-semibold text-gray-700">
                          {formatPrice(prod.price)}
                        </p>
                        <button
                          type="button"
                          onClick={() => agregarAlCarrito(prod)}
                          className="mt-1 text-[11px] font-semibold text-vinotinto-oscuro underline"
                        >
                          + Pasar al carrito
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(prod.id)}
                        className="text-gray-400 hover:text-red-500 p-1"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {favoriteProducts.length > 0 && (
              <a
                href={getWhatsAppLink("la lista de mis favoritos")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-vinotinto-oscuro text-crema text-center text-sm font-bold rounded-xl shadow hover:opacity-90 transition flex justify-center items-center gap-2"
              >
                Cotizar favoritos por WhatsApp
              </a>
            )}
          </div>
        </div>
      )}

      {/* Visor de Fotos en Grande (Lightbox) */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="self-end mb-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition"
              aria-label="Cerrar vista ampliada"
            >
              <X size={24} />
            </button>

            <div className="relative w-full flex items-center justify-center">
              <img
                src={lightbox.images[lightbox.index]}
                alt={lightbox.title}
                className="max-h-[75vh] w-auto object-contain rounded-xl shadow-2xl"
              />

              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) => ({
                        ...prev,
                        index:
                          prev.index === 0
                            ? prev.images.length - 1
                            : prev.index - 1,
                      }))
                    }
                    className="absolute left-2 sm:left-4 bg-white/95 hover:bg-white text-vinotinto-oscuro p-3 rounded-full shadow-lg transition"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) => ({
                        ...prev,
                        index:
                          prev.index === prev.images.length - 1
                            ? 0
                            : prev.index + 1,
                      }))
                    }
                    className="absolute right-2 sm:right-4 bg-white/95 hover:bg-white text-vinotinto-oscuro p-3 rounded-full shadow-lg transition"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            <div className="mt-4 text-center text-white">
              <p className="font-bold text-lg">{lightbox.title}</p>
              {lightbox.images.length > 1 && (
                <p className="text-xs text-white/70 mt-1">
                  Foto {lightbox.index + 1} de {lightbox.images.length}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}