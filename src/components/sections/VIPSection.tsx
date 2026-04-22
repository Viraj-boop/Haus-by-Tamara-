import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useI18n } from "@/lib/i18n";

const VIPSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <section className="py-32 px-6 lg:px-16 bg-charcoal relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-gold" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-gold" />
      </div>
      <div ref={ref} className="relative z-10 max-w-2xl mx-auto text-center space-y-8">
        <p className={`font-sans-body text-xs tracking-[0.3em] uppercase text-gold transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>{t.vip.label}</p>
        <h2 className={`font-serif-display text-4xl md:text-5xl font-light text-foreground transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {t.vip.titlePre} <span className="italic text-gradient-gold">{t.vip.titleAccent}</span>
        </h2>
        <p className={`font-sans-body text-sm text-muted-foreground transition-all duration-1000 delay-300 ${isVisible ? "opacity-100" : "opacity-0"}`}>{t.vip.description}</p>
        {subscribed ? (
          <div className="py-8 space-y-4">
            <div className="font-serif-display text-4xl text-gold">✦</div>
            <p className="font-serif-display text-2xl text-foreground">{t.vip.welcome}</p>
            <p className="font-sans-body text-sm text-muted-foreground">{t.vip.welcomeMessage}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={`flex flex-col sm:flex-row gap-4 max-w-md mx-auto pt-4 transition-all duration-1000 delay-400 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.vip.placeholder} className="flex-1 bg-transparent border border-border px-6 py-3 text-foreground font-sans-body text-sm focus:border-gold focus:outline-none transition-colors placeholder:text-muted-foreground" />
            <button type="submit" className="px-8 py-3 bg-gold text-primary-foreground font-sans-body text-xs tracking-[0.15em] uppercase hover:bg-gold-light transition-all duration-500 whitespace-nowrap">{t.vip.submit}</button>
          </form>
        )}
      </div>
    </section>
  );
};

export default VIPSection;
