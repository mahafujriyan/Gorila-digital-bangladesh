import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import SectionHeading from "@/components/section-heading";
import {
  faqs,
  projects,
  services,
  stats,
  testimonials,
  workflow,
} from "@/data/site-content";

function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-16 lg:px-8 lg:pt-24">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="mx-auto grid w-full max-w-7xl gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-white/72">
            <span className="h-2 w-2 rounded-full bg-[var(--color-highlight)]" />
            Bold digital systems for serious brands
          </div>

          <div className="space-y-5">
            <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
              We build digital experiences that feel expensive before a single word is read.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-white/65">
              Gorilla Digital blends strategy, design, and development into fast-moving launches for brands that want more trust, more clarity, and more momentum.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-[var(--color-highlight)] px-6 py-3.5 text-sm font-semibold text-[#0b120f] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(197,255,110,0.25)]"
            >
              Get Started
            </Link>
            <Link
              href="/projects"
              className="rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/6"
            >
              See Recent Work
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="panel animated-card p-5">
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                <p className="mt-2 text-sm leading-6 text-white/58">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-panel panel relative overflow-hidden p-6 md:p-8">
          <div className="hero-panel-grid" />
          <div className="relative z-10 space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--color-highlight)]">
                Signature direction
              </p>
              <h2 className="max-w-xl text-2xl font-semibold leading-tight text-white md:text-[2rem]">
                Dark, cinematic, and conversion-focused with motion that feels smooth, not noisy.
              </h2>
            </div>

            <div className="hero-flow-line" />

            <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.18em] text-white/38">Focus</p>
                <p className="text-2xl font-semibold leading-tight text-white">
                  Premium brand positioning with stronger visual control.
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.18em] text-white/38">Motion</p>
                <p className="text-2xl font-semibold leading-tight text-white">
                  Fluid section transitions, layered depth, and calm animation rhythm.
                </p>
              </div>
            </div>

            <div className="hero-flow-line" />

            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.18em] text-white/38">Delivery</p>
                <p className="max-w-xl text-lg leading-8 text-white/68">
                  Strategy, landing pages, project visuals, and a cleaner contact experience arranged as one premium system.
                </p>
              </div>
              <div className="hero-pulse-chip">
                <span className="hero-pulse-dot" />
                <span>Live design direction</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="px-6 py-20 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10">
        <SectionHeading
          eyebrow="Services"
          title="Core services."
          description="Short, clean, and easy to scan."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`panel animated-card relative overflow-hidden p-6 ${
                index % 3 === 1 ? "xl:translate-y-6" : ""
              }`}
            >
              <div className="service-glow" />
              <p className="relative z-10 font-mono text-xs uppercase tracking-[0.28em] text-[var(--color-highlight)]">
                {service.accent}
              </p>
              <h3 className="relative z-10 mt-4 text-2xl font-semibold text-white">
                {service.title}
              </h3>
              <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                {service.points.slice(0, 2).map((point) => (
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
    </section>
  );
}

function WorkflowSection() {
  return (
    <section className="px-6 py-20 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10">
        <SectionHeading
          eyebrow="Workflow"
          title="Simple workflow."
          description="Five clear steps."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {workflow.map((item) => (
            <article
              key={item.step}
              className="panel animated-card p-5"
            >
              <p className="font-mono text-sm tracking-[0.3em] text-[var(--color-highlight)]">
                {item.step}
              </p>
              <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="px-6 py-20 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10">
        <SectionHeading
          eyebrow="Recent Projects"
          title="Recent projects."
          description="A few selected builds."
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="panel animated-card overflow-hidden p-4">
              <div className="group relative overflow-hidden rounded-[24px] border border-white/10">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={1200}
                  height={800}
                  className="h-[240px] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06100d] via-[#06100d]/16 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-highlight)]">
                    Case study
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{project.title}</h3>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.slice(0, 2).map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/12 px-3 py-1 text-xs text-white/70"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                className="mt-6 inline-flex text-sm font-medium text-[var(--color-highlight)] transition hover:text-white"
              >
                View project
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const marqueeItems = [...testimonials, ...testimonials];

  return (
    <section className="px-6 py-20 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 overflow-hidden">
        <SectionHeading
          eyebrow="Testimonials"
          title="Client words."
          description="Short feedback only."
        />
        <div className="marquee-mask">
          <div className="marquee-track">
            {marqueeItems.map((item, index) => (
              <article
                key={`${item.name}-${index}`}
                className="panel animated-card min-w-[280px] max-w-[280px] p-5"
              >
                <p className="text-sm leading-6 text-white/72">
                  &quot;{item.feedback.split(".")[0]}.&quot;
                </p>
                <div className="mt-4">
                  <h3 className="text-base font-semibold text-white">{item.name}</h3>
                  <p className="text-sm text-white/45">{item.company}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="px-6 py-20 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10">
        <SectionHeading
          eyebrow="FAQ"
          title="Quick FAQ."
          description="Only the essentials."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <details key={faq.question} className="panel animated-card group p-6">
              <summary className="cursor-pointer list-none text-lg font-medium text-white">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm leading-6 text-white/62">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="px-6 py-20 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="panel overflow-hidden px-7 py-10 md:px-10 md:py-12">
          <div className="cta-grid" />
          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-[var(--color-highlight)]">
                Call to action
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Ready for a landing page that feels premium and actually moves people forward?
              </h2>
              <p className="text-base leading-7 text-white/65">
                Let&apos;s shape the message, the visuals, and the system behind it so the launch feels sharp from day one.
              </p>
            </div>
            <Link
              href="/contact"
              className="rounded-full bg-[var(--color-highlight)] px-6 py-3.5 text-sm font-semibold text-[#0b120f] transition hover:-translate-y-0.5"
            >
              Book a Project Call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesPreview />
        <WorkflowSection />
        <ProjectsSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
