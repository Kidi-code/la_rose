import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { Wifi, Tv, Bath, Wind, Coffee, Users } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomStandard from "@/assets/room-standard.jpg";
import roomSuite from "@/assets/room-suite.jpg";

const Rooms = () => {
  const { t } = useLanguage();

  const rooms = [
    {
      img: roomStandard,
      title: t("room.standard"),
      price: "€89",
      size: "22 m²",
      guests: `2 ${t("roomsPage.guests")}`,
      desc: t("roomsPage.standard.desc"),
      amenities: [Wifi, Tv, Bath, Coffee],
    },
    {
      img: roomDeluxe,
      title: t("room.deluxe"),
      price: "€139",
      size: "32 m²",
      guests: `2 ${t("roomsPage.guests")}`,
      desc: t("roomsPage.deluxe.desc"),
      amenities: [Wifi, Tv, Bath, Wind, Coffee],
    },
    {
      img: roomSuite,
      title: t("room.suite"),
      price: "€219",
      size: "48 m²",
      guests: `4 ${t("roomsPage.guests")}`,
      desc: t("roomsPage.suite.desc"),
      amenities: [Wifi, Tv, Bath, Wind, Coffee, Users],
    },
  ];

  return (
    <Layout>
      <section className="py-20 section-padding border-b">
        <div className="container text-center max-w-2xl">
          <ScrollReveal>
            <p className="text-primary text-sm uppercase tracking-[0.3em] mb-2 font-medium">{t("roomsPage.subtitle")}</p>
            <h1>{t("roomsPage.title")}</h1>
            <p className="text-muted-foreground mt-4 mx-auto">{t("roomsPage.desc")}</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 section-padding">
        <div className="container space-y-20">
          {rooms.map((r, i) => (
            <ScrollReveal key={r.title}>
              <div className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}>
                <div className="overflow-hidden rounded-lg aspect-[4/3]">
                  <img src={r.img} alt={r.title} loading="lazy" width={800} height={600} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className={i % 2 === 1 ? "md:[direction:ltr]" : ""}>
                  <p className="text-primary text-sm uppercase tracking-[0.2em] font-medium mb-1">{r.size} · {r.guests}</p>
                  <h2 className="mb-2">{r.title}</h2>
                  <p className="text-2xl font-heading text-primary font-bold mb-4">
                    {r.price}<span className="text-sm text-muted-foreground font-body font-normal"> {t("roomsPage.night")}</span>
                  </p>
                  <p className="text-muted-foreground mb-6">{r.desc}</p>
                  <div className="flex gap-4 mb-6">
                    {r.amenities.map((Icon, j) => (
                      <Icon key={j} size={18} className="text-primary" strokeWidth={1.5} />
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex h-10 px-6 items-center justify-center rounded-sm bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider hover:bg-primary/90 transition-colors"
                  >
                    {t("roomsPage.bookThis")}
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="py-16 bg-card border-t">
        <div className="container max-w-2xl text-center">
          <ScrollReveal>
            <h2 className="mb-6">{t("roomsPage.policies")}</h2>
            <div className="grid sm:grid-cols-2 gap-6 text-sm text-muted-foreground">
              <div className="p-4 rounded-lg border bg-secondary">
                <p className="font-semibold text-foreground mb-1">{t("roomsPage.checkin")}</p>
                <p>{t("roomsPage.checkinTime")}</p>
              </div>
              <div className="p-4 rounded-lg border bg-secondary">
                <p className="font-semibold text-foreground mb-1">{t("roomsPage.checkout")}</p>
                <p>{t("roomsPage.checkoutTime")}</p>
              </div>
              <div className="p-4 rounded-lg border bg-secondary">
                <p className="font-semibold text-foreground mb-1">{t("roomsPage.cancellation")}</p>
                <p>{t("roomsPage.cancellationDesc")}</p>
              </div>
              <div className="p-4 rounded-lg border bg-secondary">
                <p className="font-semibold text-foreground mb-1">{t("roomsPage.breakfast")}</p>
                <p>{t("roomsPage.breakfastTime")}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Rooms;
