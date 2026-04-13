import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import aboutImg from "@/assets/about-guesthouse.jpg";

const About = () => {
  const { t } = useLanguage();

  const values = [
    { title: t("about.personal"), desc: t("about.personalDesc") },
    { title: t("about.design"), desc: t("about.designDesc") },
    { title: t("about.local"), desc: t("about.localDesc") },
  ];

  const stats = [
    { value: "14+", label: t("about.years") },
    { value: "12", label: t("about.rooms") },
    { value: "5,000+", label: t("about.guests") },
    { value: "4.9", label: t("about.rating") },
  ];

  return (
    <Layout>
      <section className="py-20 section-padding border-b">
        <div className="container text-center max-w-2xl">
          <ScrollReveal>
            <p className="text-primary text-sm uppercase tracking-[0.3em] mb-2 font-medium">{t("about.subtitle")}</p>
            <h1>{t("about.title")}</h1>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 section-padding">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="overflow-hidden rounded-lg">
                <img src={aboutImg} alt="La Rose interior lounge" loading="lazy" width={800} height={600} className="w-full h-full object-cover" />
              </div>
            </ScrollReveal>
            <ScrollReveal className="reveal-delay-1">
              <div>
                <h2 className="mb-4">{t("about.legacy")}</h2>
                <p className="text-muted-foreground mb-4">{t("about.p1")}</p>
                <p className="text-muted-foreground mb-4">{t("about.p2")}</p>
                <p className="text-muted-foreground">{t("about.p3")}</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card border-y">
        <div className="container max-w-4xl">
          <ScrollReveal>
            <h2 className="text-center mb-12">{t("about.setsApart")}</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} className={`reveal-delay-${i + 1}`}>
                <div className="text-center p-6 rounded-lg border bg-secondary">
                  <h3 className="text-lg mb-3 text-primary">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 section-padding">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} className={`reveal-delay-${i + 1}`}>
                <p className="text-3xl md:text-4xl font-heading font-bold text-primary mb-1">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
