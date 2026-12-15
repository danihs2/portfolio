import { FlowDiagram } from "@/components/portfolio/flow-diagram";
import { portfolioProjects } from "@/lib/portfolio-projects";

export function PublicSystems() {
  return (
    <div className="space-y-12">
      {portfolioProjects.map((project) => (
        <article key={project.slug} className="space-y-3">
          <header className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="text-xl font-semibold tracking-tight">
              {project.title}
            </h3>
            <span className="font-mono text-xs text-muted-foreground">
              {project.period}
            </span>
          </header>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-block font-mono text-sm underline underline-offset-4"
            >
              {project.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} ↗
            </a>
          )}
          <p className="leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
          <FlowDiagram steps={project.flow} />
          <p className="font-mono text-xs text-muted-foreground">
            {project.stack.join(" · ")}
          </p>
        </article>
      ))}
    </div>
  );
}
