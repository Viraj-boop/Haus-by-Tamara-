import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useI18n } from "@/lib/i18n";

const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useI18n();

  return (
    <section className="py-32 px-6 lg:px-16 bg-charcoal">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="text-center space-y-6 mb-20">
          <p className={`font-sans-body text-xs tracking-[0.3em] uppercase text-gold transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            {t.testimonials.label}
          </p>
          <h2 className={`font-serif-display text-4xl md:text-5xl font-light text-foreground transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            {t.testimonials.titlePre} <span className="italic text-gradient-gold">{t.testimonials.titleAccent}</span> {t.testimonials.titlePost}
          </h2>
          <div className={`luxury-divider mx-auto transition-all duration-1000 delay-300 ${isVisible ? "opacity-100" : "opacity-0"}`} />
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {t.testimonials.items.map((item, i) => (
            <div
              key={item.name}
              className={`space-y-6 p-8 border border-border hover:border-gold/30 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${400 + i * 200}ms` }}
            >
              <div className="text-gold text-3xl font-serif-display">"</div>
              <p className="font-sans-body text-sm leading-[1.8] text-muted-foreground">{item.quote}</p>
              <div className="luxury-divider" />
              <div>
                <p className="font-serif-display text-lg text-foreground">{item.name}</p>
                <p className="font-sans-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-1">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
