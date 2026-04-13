import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { lang, setLang, t } = useLanguage();

  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/rooms", label: t("nav.rooms") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container flex items-center justify-between h-16">
        <Link
          to="/"
          className="font-heading text-lg md:text-xl font-semibold text-primary tracking-wide"
        >
          <span className="text-primary">La Rose</span>{" "}
          <span className="text-muted-foreground text-sm md:text-base">
            Guest House
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-primary ${
                  pathname === l.to ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setLang(lang === "en" ? "fr" : "en")}
            className="flex items-center gap-1.5 h-9 px-3 rounded-sm border text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            aria-label="Switch language"
          >
            <Globe size={14} />
            {lang === "en" ? "FR" : "EN"}
          </button>
          <Link
            to="/contact"
            className="inline-flex h-9 px-5 items-center justify-center rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider hover:bg-primary/90 transition-colors"
          >
            {t("nav.bookNow")}
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-foreground active:scale-95 transition-transform"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t bg-background">
          <ul className="flex flex-col py-4">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`block px-6 py-3 text-sm font-medium uppercase tracking-wide transition-colors ${
                    pathname === l.to
                      ? "text-primary bg-secondary"
                      : "text-muted-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="px-6 pt-3 flex items-center gap-3">
              <button
                onClick={() => setLang(lang === "en" ? "fr" : "en")}
                className="flex items-center gap-1.5 h-9 px-3 rounded-sm border text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                <Globe size={14} />
                {lang === "en" ? "FR" : "EN"}
              </button>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex h-9 px-5 items-center justify-center rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider"
              >
                {t("nav.bookNow")}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
