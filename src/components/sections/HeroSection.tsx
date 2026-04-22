import heroImage from "@/assets/hero-abaya.jpg";
import { useI18n } from "@/lib/i18n";

const HeroSection = () => {
  const { t } = useI18n();

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury abaya with gold embroidery"
          className="w-full h-full object-cover object-center"
          style={{ animation: "scaleReveal 12s ease-out forwards" }}
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent rtl:bg-gradient-to-l" />
      </div>

      <div className="relative z-10 flex flex-col justify-end h-full pb-24 lg:pb-32 px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="space-y-8">
          <div className="luxury-divider" style={{ animation: "fadeIn 1s ease-out 0.3s forwards", opacity: 0 }} />
          <p
            className="font-sans-body text-xs tracking-[0.3em] uppercase text-gold"
            style={{ animation: "fadeUp 0.8s ease-out 0.5s forwards", opacity: 0 }}
          >
            {t.hero.subtitle}
          </p>
          <h1
            className="font-serif-display text-4xl md:text-6xl lg:text-8xl font-light leading-[1.1] text-foreground max-w-3xl"
            style={{ animation: "fadeUp 1s ease-out 0.7s forwards", opacity: 0 }}
          >
            {t.hero.titleLine1}{" "}
            <span className="text-gradient-gold italic">{t.hero.titleAccent}</span>
            <br />
            {t.hero.titleLine2}
          </h1>
          <div
            className="flex flex-col sm:flex-row gap-4 pt-4"
            style={{ animation: "fadeUp 0.8s ease-out 1.2s forwards", opacity: 0 }}
          >
            <a
              href="#collections"
              className="inline-flex items-center justify-center px-10 py-4 border border-gold text-gold font-sans-body text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-primary-foreground transition-all duration-500"
            >
              {t.hero.ctaExplore}
            </a>
            <a
              href="#private-viewing"
              className="inline-flex items-center justify-center px-10 py-4 bg-gold text-primary-foreground font-sans-body text-xs tracking-[0.2em] uppercase hover:bg-gold-light transition-all duration-500"
            >
              {t.hero.ctaBooking}
            </a>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        style={{ animation: "fadeIn 1s ease-out 2s forwards, float 3s ease-in-out 2s infinite", opacity: 0 }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
