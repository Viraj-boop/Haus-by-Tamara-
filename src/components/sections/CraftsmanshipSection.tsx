import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useI18n } from "@/lib/i18n";
import craftsmanshipImage from "@/assets/craftsmanship.jpg";

const CraftsmanshipSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useI18n();

  return (
    <section id="atelier" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal to-background" />
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className={`w-full lg:w-1/2 space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
            <p className="font-sans-body text-xs tracking-[0.3em] uppercase text-gold">{t.craftsmanship.label}</p>
            <h2 className="font-serif-display text-4xl md:text-6xl font-light text-foreground leading-tight">
              {t.craftsmanship.titleLine1}<br />
              <span className="italic text-gradient-gold">{t.craftsmanship.titleAccent}</span>
            </h2>
            <div className="luxury-divider" />
            <p className="font-sans-body text-sm leading-[1.8] text-muted-foreground max-w-lg">{t.craftsmanship.description}</p>
            <div className="grid grid-cols-3 gap-8 pt-8">
              {t.craftsmanship.stats.map((stat) => (
                <div key={stat.label} className="space-y-2">
                  <p className="font-serif-display text-3xl text-gold">{stat.value}</p>
                  <p className="font-sans-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={`w-full lg:w-1/2 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
            <div className="relative">
              <img src={craftsmanshipImage} alt="Gold embroidery craftsmanship" className="w-full h-[500px] lg:h-[650px] object-cover" loading="lazy" width={1200} height={800} />
              <div className="absolute inset-0 border border-gold/20 -translate-x-4 -translate-y-4 rtl:translate-x-4 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CraftsmanshipSection;
