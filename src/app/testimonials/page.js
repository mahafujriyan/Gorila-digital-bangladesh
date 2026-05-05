import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import SectionHeading from "@/components/section-heading";
import { testimonials } from "@/data/site-content";

export const metadata = {
  title: "Testimonials | Gorilla Digital Agency",
  description: "Client feedback and trust signals from Gorilla Digital Agency projects.",
};

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <Navbar />
      <main className="px-6 py-20 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-12">
          <SectionHeading
            eyebrow="Testimonials"
            title="Client feedback, presented with motion and breathing room."
            description="The home page uses a running rail; this page gives each testimonial more space."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {testimonials.map((item) => (
              <article key={item.name} className="panel animated-card p-7">
                <p className="text-lg leading-8 text-white/72">&quot;{item.feedback}&quot;</p>
                <div className="mt-8">
                  <h2 className="text-xl font-semibold text-white">{item.name}</h2>
                  <p className="text-sm text-white/45">{item.company}</p>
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
