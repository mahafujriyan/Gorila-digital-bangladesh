import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import SectionHeading from "@/components/section-heading";
import { faqs } from "@/data/site-content";

export const metadata = {
  title: "FAQ | Gorilla Digital Agency",
  description: "Frequently asked questions about process, timing, and delivery.",
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <Navbar />
      <main className="px-6 py-20 lg:px-8">
        <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="FAQ"
            title="Accordion-style answers for common project questions."
            description="This keeps the page lightweight while making expectations very clear."
          />
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="panel animated-card p-6">
                <summary className="cursor-pointer list-none text-lg font-medium text-white">
                  {faq.question}
                </summary>
                <p className="mt-4 text-sm leading-7 text-white/62">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
