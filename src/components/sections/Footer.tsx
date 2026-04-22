import { useI18n } from "@/lib/i18n";

const Footer = () => {
  const { t } = useI18n();
  const navItems = [t.nav.collections, t.nav.atelier, t.nav.ourStory, t.nav.privateViewing];
  const navHrefs = ["#collections", "#atelier", "#our-story", "#private-viewing"];

  return (
    <footer className="py-20 px-6 lg:px-16 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2 space-y-6">
            <h3 className="font-serif-display text-2xl tracking-[0.15em] text-foreground uppercase">
              Haus <span className="text-gold">by Tamara</span>
            </h3>
            <p className="font-sans-body text-sm leading-relaxed text-muted-foreground max-w-sm">{t.footer.description}</p>
            <div className="flex gap-6">
              <a href="#" className="text-muted-foreground hover:text-gold transition-colors text-sm">Instagram</a>
              <a href="#" className="text-muted-foreground hover:text-gold transition-colors text-sm">Pinterest</a>
              <a href="https://wa.me/971500000000" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-gold transition-colors text-sm">WhatsApp</a>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="font-sans-body text-[10px] tracking-[0.2em] uppercase text-gold">{t.footer.explore}</h4>
            <div className="space-y-3">
              {navItems.map((link, i) => (
                <a key={navHrefs[i]} href={navHrefs[i]} className="block font-sans-body text-sm text-muted-foreground hover:text-foreground transition-colors">{link}</a>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="font-sans-body text-[10px] tracking-[0.2em] uppercase text-gold">{t.footer.visitUs}</h4>
            <div className="space-y-3 font-sans-body text-sm text-muted-foreground">
              <p>{t.footer.address1}</p>
              <p>{t.footer.address2}</p>
              <p>{t.footer.address3}</p>
              <p className="pt-2 text-gold">{t.footer.byAppointment}</p>
            </div>
          </div>
        </div>
        <div className="luxury-divider mx-auto mb-8" />
        <div className="text-center">
          <p className="font-sans-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
