import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useI18n } from "@/lib/i18n";
import { products } from "@/lib/products";
import { Link } from "react-router-dom";

const CollectionSection = () => {
  return (
    <section id="collections" className="py-32 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <SectionHeader />
        <div className="space-y-40 mt-24">
          {products.map((product, index) => (
            <ProductStory key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const SectionHeader = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useI18n();
  return (
    <div ref={ref} className="text-center space-y-6">
      <p className={`font-sans-body text-xs tracking-[0.3em] uppercase text-gold transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
        {t.collection.label}
      </p>
      <h2 className={`font-serif-display text-4xl md:text-6xl font-light text-foreground transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        {t.collection.titleLine1}
        <br />
        <span className="italic text-gradient-gold">{t.collection.titleAccent}</span>
      </h2>
      <div className={`luxury-divider mx-auto transition-all duration-1000 delay-400 ${isVisible ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
};

const ProductStory = ({ product, index }: { product: typeof products[0]; index: number }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const { lang, t } = useI18n();
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 lg:gap-20 items-center`}
    >
      <div className={`w-full lg:w-1/2 overflow-hidden transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <div className="relative group">
          <img
            src={product.images[0]}
            alt={product.name[lang]}
            className="w-full h-[600px] lg:h-[750px] object-cover transition-transform duration-[2s] group-hover:scale-105"
            loading="lazy"
            width={800}
            height={1080}
          />
          {product.limited && (
            <div className="absolute top-6 left-6 rtl:left-auto rtl:right-6 px-4 py-2 border border-gold bg-background/80 backdrop-blur-sm">
              <span className="font-sans-body text-[10px] tracking-[0.2em] uppercase text-gold">
                {t.collection.limitedEdition}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className={`w-full lg:w-1/2 space-y-8 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <div className="luxury-divider" />
        <p className="font-sans-body text-[10px] tracking-[0.3em] uppercase text-gold">
          {product.fabric[lang]}
        </p>
        <h3 className="font-serif-display text-3xl md:text-5xl font-light text-foreground">
          {product.name[lang]}
        </h3>
        <p className="font-sans-body text-sm leading-relaxed text-muted-foreground max-w-md">
          {product.description[lang]}
        </p>
        <p className="font-serif-display text-2xl text-gold">
          AED {product.priceFormatted}
        </p>
        <div className="flex flex-wrap gap-4 pt-4">
          <Link
            to={`/product/${product.id}`}
            className="px-8 py-3 border border-gold text-gold font-sans-body text-xs tracking-[0.15em] uppercase hover:bg-gold hover:text-primary-foreground transition-all duration-500"
          >
            {t.collection.viewDetails}
          </Link>
          <a
            href="https://wa.me/971500000000"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-secondary text-secondary-foreground font-sans-body text-xs tracking-[0.15em] uppercase hover:bg-muted transition-all duration-500"
          >
            {t.collection.inquireWhatsApp}
          </a>
        </div>
      </div>
    </div>
  );
};

export default CollectionSection;
