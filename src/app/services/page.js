import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import SectionHeading from "@/components/section-heading";
import { services } from "@/data/site-content";

export const metadata = {
  title: "Services | Gorilla Digital Agency",
  description: "Web development, UI/UX, SEO, and SaaS delivery for premium digital products.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <Navbar />
      <main className="px-6 py-20 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-12">
          <SectionHeading
            eyebrow="Services"
            title="Specialized execution across ads, design, development, motion, and AI."
            description="The service system now mirrors your real offer set and presents it in a more polished animated layout."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.title}
                className={`panel animated-card relative overflow-hidden p-7 ${
                  index % 3 === 1 ? "xl:translate-y-6" : ""
                }`}
              >
                <div className="service-glow" />
                <p className="relative z-10 font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-highlight)]">
                  {service.accent}
                </p>
                <h2 className="relative z-10 mt-4 text-3xl font-semibold text-white">
                  {service.title}
                </h2>
                <p className="relative z-10 mt-4 max-w-2xl text-sm leading-7 text-white/62">
                  {service.description}
                </p>
                <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                  {service.points.map((point) => (
                    <span
                      key={point}
                      className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-white/72"
                    >
                      {point}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
