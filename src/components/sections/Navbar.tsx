import { useState, useEffect } from "react";
import { useI18n } from "@/lib/i18n";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useI18n();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: t.nav.collections, href: "#collections" },
    { label: t.nav.atelier, href: "#atelier" },
    { label: t.nav.ourStory, href: "#our-story" },
    { label: t.nav.privateViewing, href: "#private-viewing" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="font-serif-display text-2xl tracking-[0.2em] text-foreground uppercase">
            Haus <span className="text-gold">by Tamara</span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans-body text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors duration-500"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="font-sans-body text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors duration-500 border border-border px-3 py-1.5"
            >
              {lang === "en" ? "عربي" : "English"}
            </button>
            <a
              href="https://wa.me/971500000000"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans-body text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors duration-500"
            >
              {t.nav.contact}
            </a>
          </div>

          <div className="flex md:hidden items-center gap-4">
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="font-sans-body text-[10px] tracking-[0.15em] uppercase text-muted-foreground border border-border px-2 py-1"
            >
              {lang === "en" ? "عربي" : "EN"}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-foreground">
              <div className="space-y-1.5">
                <span className={`block w-6 h-px bg-foreground transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                <span className={`block w-6 h-px bg-foreground transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`block w-6 h-px bg-foreground transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-sm border-t border-border">
          <div className="px-6 py-8 space-y-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block font-sans-body text-sm tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
