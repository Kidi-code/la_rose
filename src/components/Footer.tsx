import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t bg-card py-12">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-primary text-lg tracking-widest uppercase mb-4">
              La Rose guest house
            </h3>
            <p className="text-sm text-muted-foreground">{t("footer.desc")}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              {t("footer.quickLinks")}
            </h4>
            <ul className="space-y-2">
              {[
                { to: "/", label: t("nav.home") },
                { to: "/rooms", label: t("nav.rooms") },
                { to: "/about", label: t("nav.about") },
                { to: "/contact", label: t("nav.contact") },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              {t("footer.contact")}
            </h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>12 Du Carmel Avenue, DR Congo</p>
              <p>+243 99539435</p>
              <p>info@larose-guesthouse.com</p>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} La Rose Guest House. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
