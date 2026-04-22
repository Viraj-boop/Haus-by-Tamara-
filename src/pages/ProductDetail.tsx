import { useParams, Link } from "react-router-dom";
import { useState, useRef, useCallback } from "react";
import { getProductById } from "@/lib/products";
import { useI18n } from "@/lib/i18n";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import WhatsAppButton from "@/components/sections/WhatsAppButton";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { lang, t } = useI18n();
  const product = getProductById(id || "");

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="font-serif-display text-4xl text-foreground">Product Not Found</h1>
          <Link to="/" className="text-gold hover:text-gold-light transition-colors font-sans-body text-sm tracking-[0.15em] uppercase">
            {t.product.backToCollection}
          </Link>
        </div>
      </div>
    );
  }

  const name = product.name[lang];
  const description = product.longDescription[lang];
  const fabric = product.fabric[lang];
  const origin = product.origin[lang];
  const care = product.careInstructions[lang];
  const craftsmanship = product.craftsmanshipDetails[lang];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="pt-28 pb-32 px-6 lg:px-16 max-w-7xl mx-auto">
        <Link
          to="/#collections"
          className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors font-sans-body text-xs tracking-[0.15em] uppercase mb-12 block"
        >
          <span className="rtl:rotate-180">←</span> {t.product.backToCollection}
        </Link>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Image with Zoom */}
          <div className="w-full lg:w-1/2">
            <ImageZoom src={product.images[0]} alt={name} />
            <p className="text-center mt-4 font-sans-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
              {t.product.zoomHint}
            </p>
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-1/2 space-y-10">
            {product.limited && (
              <div className="inline-block px-4 py-2 border border-gold">
                <span className="font-sans-body text-[10px] tracking-[0.2em] uppercase text-gold">
                  {t.collection.limitedEdition}
                </span>
              </div>
            )}

            <div className="space-y-4">
              <p className="font-sans-body text-[10px] tracking-[0.3em] uppercase text-gold">
                {fabric}
              </p>
              <h1 className="font-serif-display text-4xl md:text-5xl font-light text-foreground">
                {name}
              </h1>
              <p className="font-serif-display text-3xl text-gold">
                AED {product.priceFormatted}
              </p>
            </div>

            <div className="luxury-divider" />

            <p className="font-sans-body text-sm leading-[1.8] text-muted-foreground">
              {description}
            </p>

            {/* Details Tabs */}
            <DetailTabs
              fabric={fabric}
              origin={origin}
              care={care}
              craftsmanship={craftsmanship}
            />

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="flex-1 px-8 py-4 bg-gold text-primary-foreground font-sans-body text-xs tracking-[0.2em] uppercase hover:bg-gold-light transition-all duration-500">
                {t.product.buyNow}
              </button>
              <a
                href="https://wa.me/971500000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-8 py-4 border border-gold text-gold font-sans-body text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-primary-foreground transition-all duration-500 text-center"
              >
                {t.collection.inquireWhatsApp}
              </a>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

/* ─── Image Zoom Component ─── */
const ImageZoom = ({ src, alt }: { src: string; alt: string }) => {
  const [zoomed, setZoomed] = useState(false);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPosition({ x, y });
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden cursor-zoom-in group"
      onClick={() => setZoomed(!zoomed)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setZoomed(false)}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-[500px] lg:h-[750px] object-cover transition-transform duration-700"
        style={
          zoomed
            ? {
                transform: "scale(2.5)",
                transformOrigin: `${position.x}% ${position.y}%`,
                cursor: "zoom-out",
              }
            : {}
        }
        width={800}
        height={1080}
      />
      <div className="absolute inset-0 border border-gold/10 pointer-events-none" />
    </div>
  );
};

/* ─── Detail Tabs ─── */
const DetailTabs = ({
  fabric,
  origin,
  care,
  craftsmanship,
}: {
  fabric: string;
  origin: string;
  care: string;
  craftsmanship: string;
}) => {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { label: t.product.details, content: `${t.product.fabric}: ${fabric}\n\n${t.product.origin}: ${origin}\n\n${t.product.careInstructions}: ${care}` },
    { label: t.product.craftsmanship, content: craftsmanship },
    { label: t.product.shipping, content: t.product.shippingInfo },
  ];

  return (
    <div className="space-y-6">
      <div className="flex gap-8 border-b border-border">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(i)}
            className={`pb-3 font-sans-body text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
              activeTab === i
                ? "text-gold border-b border-gold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <p className="font-sans-body text-sm leading-[1.8] text-muted-foreground whitespace-pre-line">
        {tabs[activeTab].content}
      </p>
    </div>
  );
};

export default ProductDetail;
