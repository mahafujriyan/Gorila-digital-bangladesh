import Image from "next/image";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import SectionHeading from "@/components/section-heading";
import { projects } from "@/data/site-content";

export const metadata = {
  title: "Projects | Gorilla Digital Agency",
  description: "Recent web and product work from Gorilla Digital Agency.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <Navbar />
      <main className="px-6 py-20 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-12">
          <SectionHeading
            eyebrow="Projects"
            title="A grid of recent work with real visual surfaces."
            description="Each project card now uses a custom image panel so the section feels richer and more believable."
          />
          <div className="grid gap-5 lg:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="panel animated-card overflow-hidden p-6">
                <div className="group relative overflow-hidden rounded-[24px] border border-white/10">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={1200}
                    height={800}
                    className="h-[300px] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07110e] via-[#07110e]/12 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h2 className="text-3xl font-semibold text-white">{project.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-white/74">{project.summary}</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/12 px-3 py-1 text-xs text-white/70"
                    >
                      {item}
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
