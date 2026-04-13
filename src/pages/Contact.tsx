import { useState } from "react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/i18n/LanguageContext";

const Contact = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    checkIn: "",
    checkOut: "",
    guests: "1",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast({
      title: t("contact.toastTitle"),
      description: t("contact.toastDesc"),
    });
  };

  return (
    <Layout>
      <section className="py-20 section-padding border-b">
        <div className="container text-center max-w-2xl">
          <ScrollReveal>
            <p className="text-primary text-sm uppercase tracking-[0.3em] mb-2 font-medium">
              {t("contact.subtitle")}
            </p>
            <h1>{t("contact.title")}</h1>
            <p className="text-muted-foreground mt-4 mx-auto">
              {t("contact.desc")}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 section-padding">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <ScrollReveal>
              <div className="space-y-8">
                <h2 className="mb-6">{t("contact.details")}</h2>
                {[
                  // { icon: MapPin, title: t("contact.address"), detail: t("contact.addressDetail") },
                  {
                    icon: MapPin,
                    title: "Address",
                    detail: (
                      <>
                        1 Du Carmel Avenue
                        <br />
                        Dr Congo
                      </>
                    ),
                  },
                  {
                    icon: Phone,
                    title: t("contact.phone"),
                    detail: "+243 1 23 45 67 8",
                  },
                  {
                    icon: Mail,
                    title: t("contact.email"),
                    detail: "info@larose-guesthouse.com",
                  },
                  {
                    icon: Clock,
                    title: t("contact.hours"),
                    detail: t("contact.hoursDetail"),
                  },
                ].map((c) => (
                  <div key={c.title} className="flex gap-4">
                    <c.icon
                      className="text-primary mt-1 shrink-0"
                      size={20}
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        {c.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {c.detail}
                      </p>
                    </div>
                  </div>
                ))}

                <div className="p-6 rounded-lg border bg-card mt-8">
                  <h3 className="text-lg mb-3 text-primary">
                    {t("contact.followUs")}
                  </h3>
                  <div className="flex gap-4">
                    {[
                      { label: "Instagram", url: "https://instagram.com" },
                      { label: "Facebook", url: "https://facebook.com" },
                      { label: "TripAdvisor", url: "https://tripadvisor.com" },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors underline underline-offset-4"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="reveal-delay-1">
              {submitted ? (
                <div className="rounded-lg border bg-card p-10 text-center">
                  <h3 className="text-primary text-2xl mb-3">
                    {t("contact.thankYou")}
                  </h3>
                  <p className="text-muted-foreground">
                    {t("contact.thankYouDesc")}
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-lg border bg-card p-8 space-y-5"
                >
                  <h3 className="text-lg mb-2">{t("contact.bookStay")}</h3>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                      {t("contact.fullName")}
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-sm bg-secondary border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder={t("contact.namePlaceholder")}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                      {t("contact.emailLabel")}
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-sm bg-secondary border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder={t("contact.emailPlaceholder")}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                        {t("contact.checkin")}
                      </label>
                      <input
                        required
                        type="date"
                        value={form.checkIn}
                        onChange={(e) =>
                          setForm({ ...form, checkIn: e.target.value })
                        }
                        className="w-full h-10 px-3 rounded-sm bg-secondary border text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                        {t("contact.checkout")}
                      </label>
                      <input
                        required
                        type="date"
                        value={form.checkOut}
                        onChange={(e) =>
                          setForm({ ...form, checkOut: e.target.value })
                        }
                        className="w-full h-10 px-3 rounded-sm bg-secondary border text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                      {t("contact.guests")}
                    </label>
                    <select
                      value={form.guests}
                      onChange={(e) =>
                        setForm({ ...form, guests: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-sm bg-secondary border text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                      {[1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n}{" "}
                          {n === 1 ? t("contact.guest") : t("contact.guests")}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                      {t("contact.message")}
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-sm bg-secondary border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                      placeholder={t("contact.messagePlaceholder")}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full h-11 rounded-sm bg-primary text-primary-foreground text-sm font-semibold uppercase tracking-wider hover:bg-primary/90 transition-colors"
                  >
                    {t("contact.send")}
                  </button>
                </form>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
