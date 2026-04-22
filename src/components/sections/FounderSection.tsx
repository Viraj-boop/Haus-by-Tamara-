import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useI18n } from "@/lib/i18n";
import founderImage from "@/assets/founder-portrait.jpg";

const FounderSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useI18n();

  return (
    <section id="our-story" className="py-32 px-6 lg:px-16">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row-reverse gap-16 lg:gap-24 items-center">
          <div className={`w-full lg:w-5/12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
            <div className="relative">
              <img src={founderImage} alt="Tamara, Founder" className="w-full h-[550px] object-cover object-top" loading="lazy" width={800} height={1000} />
              <div className="absolute -bottom-4 -right-4 rtl:-right-auto rtl:-left-4 w-full h-full border border-gold/20 pointer-events-none" />
            </div>
          </div>
          <div className={`w-full lg:w-7/12 space-y-8 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
            <p className="font-sans-body text-xs tracking-[0.3em] uppercase text-gold">{t.founder.label}</p>
            <h2 className="font-serif-display text-4xl md:text-6xl font-light text-foreground leading-tight">
              {t.founder.titleLine1}<br />
              <span className="italic text-gradient-gold">{t.founder.titleAccent}</span>
            </h2>
            <div className="luxury-divider" />
            <div className="space-y-6">
              <p className="font-sans-body text-sm leading-[1.8] text-muted-foreground max-w-xl">{t.founder.para1}</p>
              <p className="font-sans-body text-sm leading-[1.8] text-muted-foreground max-w-xl">{t.founder.para2}</p>
            </div>
            <blockquote className="border-l-2 rtl:border-l-0 rtl:border-r-2 border-gold pl-6 rtl:pl-0 rtl:pr-6 py-2">
              <p className="font-serif-display text-xl md:text-2xl italic text-foreground">{t.founder.quote}</p>
              <cite className="font-sans-body text-xs tracking-[0.15em] uppercase text-gold mt-4 block not-italic">{t.founder.quoteAuthor}</cite>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
