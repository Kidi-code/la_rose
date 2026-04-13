import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { Wifi, Car, Coffee, Star } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import guest from "@/assets/guest.mp4";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomStandard from "@/assets/room-standard.jpg";
import roomSuite from "@/assets/room-suite.jpg";

const Index = () => {
  const { t } = useLanguage();

  const rooms = [
    {
      img: roomStandard,
      title: t("room.standard"),
      price: t("room.standard.price"),
      desc: t("room.standard.desc"),
    },
    {
      img: roomDeluxe,
      title: t("room.deluxe"),
      price: t("room.deluxe.price"),
      desc: t("room.deluxe.desc"),
    },
    {
      img: roomSuite,
      title: t("room.suite"),
      price: t("room.suite.price"),
      desc: t("room.suite.desc"),
    },
  ];

  const amenities = [
    { icon: Wifi, label: t("amenity.wifi") },
    { icon: Coffee, label: t("amenity.breakfast") },
    { icon: Car, label: t("amenity.parking") },
    { icon: Star, label: t("amenity.concierge") },
  ];

  const testimonials = [
    { name: t("testimonial.1.name"), text: t("testimonial.1.text"), rating: 5 },
    { name: t("testimonial.2.name"), text: t("testimonial.2.text"), rating: 5 },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105"
          src={guest}
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          <ScrollReveal>
            <p className="text-primary text-base md:text-lg uppercase tracking-[0.3em] mb-4 font-semibold">
              {t("hero.welcome")}
            </p>
            <h1 className="text-foreground mb-6 text-glow text-5xl md:text-7xl lg:text-8xl font-bold drop-shadow-lg">
              La Rose Guest House
            </h1>
            <p className="text-foreground/80 text-lg md:text-xl mb-8 mx-auto font-medium drop-shadow-md">
              {t("hero.subtitle")}
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                to="/rooms"
                className="inline-flex h-11 px-8 items-center justify-center rounded-sm bg-primary text-primary-foreground text-sm font-semibold uppercase tracking-wider hover:bg-primary/90 transition-colors"
              >
                {t("hero.viewRooms")}
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-11 px-8 items-center justify-center rounded-sm border border-primary text-primary text-sm font-semibold uppercase tracking-wider hover:bg-primary/10 transition-colors"
              >
                {t("hero.bookNow")}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-16 border-b">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {amenities.map((a, i) => (
              <ScrollReveal key={a.label} className={`reveal-delay-${i + 1}`}>
                <div
                  className="text-center float"
                  style={{ animationDelay: `${i * 0.5}s` }}
                >
                  <a.icon
                    className="mx-auto mb-3 text-primary"
                    size={28}
                    strokeWidth={1.5}
                  />
                  <p className="text-sm font-medium text-foreground">
                    {a.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section className="py-20 section-padding">
        <div className="container">
          <ScrollReveal>
            <p className="text-primary text-sm uppercase tracking-[0.3em] mb-2 text-center font-medium">
              {t("rooms.subtitle")}
            </p>
            <h2 className="text-center mb-12">{t("rooms.title")}</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {rooms.map((r, i) => (
              <ScrollReveal key={r.title} className={`reveal-delay-${i + 1}`}>
                <div className="group rounded-lg overflow-hidden border bg-card hover-lift">
                  <div className="overflow-hidden aspect-[4/3]">
                    <img
                      src={r.img}
                      alt={r.title}
                      loading="lazy"
                      width={800}
                      height={600}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg mb-1">{r.title}</h3>
                    <p className="text-primary text-sm font-semibold mb-2">
                      {r.price}
                    </p>
                    <p className="text-sm text-muted-foreground">{r.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/rooms"
              className="inline-flex h-11 px-8 items-center justify-center rounded-sm border border-primary text-primary text-sm font-semibold uppercase tracking-wider hover:bg-primary/10 transition-colors"
            >
              {t("rooms.viewAll")}
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-card border-y">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <p className="text-primary text-sm uppercase tracking-[0.3em] mb-2 text-center font-medium">
              {t("testimonials.subtitle")}
            </p>
            <h2 className="text-center mb-12">{t("testimonials.title")}</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((te, i) => (
              <ScrollReveal key={te.name} className={`reveal-delay-${i + 1}`}>
                <div className="p-6 rounded-lg border bg-secondary">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: te.rating }).map((_, j) => (
                      <Star
                        key={j}
                        size={14}
                        className="fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-foreground italic mb-4">
                    "{te.text}"
                  </p>
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                    — {te.name}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 section-padding">
        <div className="container text-center max-w-xl">
          <ScrollReveal>
            <h2 className="mb-4">{t("cta.title")}</h2>
            <p className="text-muted-foreground mb-8 mx-auto">
              {t("cta.desc")}
            </p>
            <Link
              to="/contact"
              className="inline-flex h-11 px-8 items-center justify-center rounded-sm bg-primary text-primary-foreground text-sm font-semibold uppercase tracking-wider hover:bg-primary/90 transition-colors"
            >
              {t("cta.button")}
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
