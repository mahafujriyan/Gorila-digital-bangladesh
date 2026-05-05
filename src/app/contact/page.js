import ContactForm from "@/components/contact-form";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import SectionHeading from "@/components/section-heading";

export const metadata = {
  title: "Contact | Gorilla Digital Agency",
  description: "Start a project conversation with Gorilla Digital Agency.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <Navbar />
      <main className="px-6 py-20 lg:px-8">
        <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-8">
            <SectionHeading
              eyebrow="Contact"
              title="Tell us what you are building."
              description="Share the goal, timeline, and rough scope. We will reply with the clearest next step."
            />
            <div className="panel animated-card p-6">
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-[var(--color-highlight)]">
                Direct contact
              </p>
              <p className="mt-4 text-sm leading-7 text-white/62">
                Email: hello@gorilladigital.dev
                <br />
                Phone: +880 17 0000 0000
                <br />
                Availability: Mon to Sat, remote-first
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
