import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";

import { ProjectVisual } from "@/components/portfolio-project-visual";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/portfolio-projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Project Gallery | Sahil Kumar" },
      {
        name: "description",
        content:
          "Explore Sahil Kumar's projects in fraud detection, career opportunities, and machine-learning price prediction.",
      },
      { property: "og:title", content: "Project Gallery | Sahil Kumar" },
      {
        property: "og:description",
        content:
          "Three projects spanning machine learning, full-stack development, and data-driven products.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectGallery,
});

function ProjectGallery() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-foreground/15 px-5 py-5 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4">
          <Link to="/" className="font-display text-2xl font-black">Sahil<span className="text-primary">.</span></Link>
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/"><ArrowLeft /> Back to portfolio</Link>
          </Button>
        </div>
      </header>

      <section className="section-pad">
        <div className="mx-auto max-w-[1360px]">
          <p className="section-label">Selected work · 2026</p>
          <div className="mt-6 grid gap-8 border-b border-foreground/20 pb-12 md:grid-cols-[1fr_auto] md:items-end">
            <h1 className="max-w-5xl font-display text-[clamp(3.5rem,8vw,8rem)] font-black leading-[0.9]">Project Gallery</h1>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
              A selection of data, machine-learning, and software projects. Visit each repository for source code and project details.
            </p>
          </div>

          <div className="mt-12 grid gap-x-7 gap-y-14 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="group min-w-0">
                <ProjectVisual motif={project.motif} number={project.number} />
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-primary">PROJECT / {project.number}</p>
                    <h2 className="mt-3 font-display text-2xl font-black leading-tight sm:text-3xl">{project.title}</h2>
                  </div>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                </div>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-foreground/15 px-3 py-1.5 text-xs font-medium">{tag}</span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button asChild variant="outline" className="rounded-full hover:bg-primary-foreground/90 hover:text-primary">
                    <a href={project.github} target="_blank" rel="noreferrer"><Github /> GitHub repository <ArrowUpRight /></a>
                  </Button>
                  {project.demo ? (
                    <Button asChild className="rounded-full">
                      <a href={project.demo} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight /></a>
                    </Button>
                  ) : (
                    <span className="text-sm text-muted-foreground">No live demo available</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-ink px-5 py-8 text-ink-foreground sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4">
          <p className="font-display text-xl font-black">Sahil<span className="text-primary-bright">.</span></p>
          <div className="flex items-center gap-5 text-sm text-ink-foreground/70">
            <a href="https://github.com/sahilkumar727" target="_blank" rel="noreferrer" className="transition-colors hover:text-ink-foreground">GitHub</a>
            <a href="https://www.linkedin.com/in/sahilkumar121" target="_blank" rel="noreferrer" className="transition-colors hover:text-ink-foreground">LinkedIn</a>
            <Link to="/" className="text-sm text-ink-foreground/70 transition-colors hover:text-ink-foreground">Return to portfolio</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}