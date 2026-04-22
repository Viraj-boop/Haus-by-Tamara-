import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useI18n } from "@/lib/i18n";

const BookingSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useI18n();
  const [formData, setFormData] = useState({ name: "", email: "", date: "", time: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="private-viewing" className="py-32 px-6 lg:px-16">
      <div ref={ref} className="max-w-4xl mx-auto">
        <div className="text-center space-y-6 mb-16">
          <p className={`font-sans-body text-xs tracking-[0.3em] uppercase text-gold transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            {t.booking.label}
          </p>
          <h2 className={`font-serif-display text-4xl md:text-6xl font-light text-foreground transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            {t.booking.titlePre} <span className="italic text-gradient-gold">{t.booking.titleAccent}</span>
          </h2>
          <p className={`font-sans-body text-sm text-muted-foreground max-w-lg mx-auto transition-all duration-1000 delay-300 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            {t.booking.description}
          </p>
          <div className={`luxury-divider mx-auto transition-all duration-1000 delay-400 ${isVisible ? "opacity-100" : "opacity-0"}`} />
        </div>

        {submitted ? (
          <div className="text-center space-y-6 py-16 border border-gold/20 bg-charcoal">
            <div className="font-serif-display text-5xl text-gold">✦</div>
            <h3 className="font-serif-display text-3xl text-foreground">{t.booking.thankYou}</h3>
            <p className="font-sans-body text-sm text-muted-foreground">{t.booking.thankYouMessage}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={`space-y-8 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="font-sans-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{t.booking.fullName}</label>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-transparent border-b border-border py-3 text-foreground font-sans-body text-sm focus:border-gold focus:outline-none transition-colors" placeholder={t.booking.namePlaceholder} />
              </div>
              <div className="space-y-2">
                <label className="font-sans-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{t.booking.email}</label>
                <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full bg-transparent border-b border-border py-3 text-foreground font-sans-body text-sm focus:border-gold focus:outline-none transition-colors" placeholder={t.booking.emailPlaceholder} />
              </div>
              <div className="space-y-2">
                <label className="font-sans-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{t.booking.preferredDate}</label>
                <input type="date" required value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full bg-transparent border-b border-border py-3 text-foreground font-sans-body text-sm focus:border-gold focus:outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="font-sans-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{t.booking.preferredTime}</label>
                <select required value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} className="w-full bg-transparent border-b border-border py-3 text-foreground font-sans-body text-sm focus:border-gold focus:outline-none transition-colors">
                  <option value="" className="bg-background">{t.booking.selectTime}</option>
                  <option value="10:00" className="bg-background">10:00 AM</option>
                  <option value="12:00" className="bg-background">12:00 PM</option>
                  <option value="14:00" className="bg-background">2:00 PM</option>
                  <option value="16:00" className="bg-background">4:00 PM</option>
                  <option value="18:00" className="bg-background">6:00 PM</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="font-sans-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{t.booking.message}</label>
              <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={3} className="w-full bg-transparent border-b border-border py-3 text-foreground font-sans-body text-sm focus:border-gold focus:outline-none transition-colors resize-none" placeholder={t.booking.messagePlaceholder} />
            </div>
            <div className="text-center pt-4">
              <button type="submit" className="px-16 py-4 bg-gold text-primary-foreground font-sans-body text-xs tracking-[0.2em] uppercase hover:bg-gold-light transition-all duration-500">
                {t.booking.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default BookingSection;
