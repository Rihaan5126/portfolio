import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryLabels, getAdjacentProjects, getProject, projects } from "@/lib/data";
import type { CaseStudySectionId } from "@/lib/types";
import { CaseStudySection, Prose } from "@/components/project/CaseStudySection";
import { FlowDiagram } from "@/components/project/FlowDiagram";
import { ProjectActions } from "@/components/project/ProjectLinks";
import { ProjectMedia } from "@/components/project/ProjectMedia";
import { ProjectNav } from "@/components/project/ProjectNav";
import { ArrowLeft } from "@/components/ui/Icons";
import { MetricCallout } from "@/components/ui/MetricCallout";
import { revealDelay } from "@/components/ui/reveal";

export const dynamicParams = false;

const defaultOrder: CaseStudySectionId[] = [
  "story",
  "how-it-works",
  "engineering",
  "results",
  "gallery",
];

const sectionLabels: Record<CaseStudySectionId, string> = {
  story: "The problem",
  "how-it-works": "How it works",
  engineering: "Engineering",
  results: "Results",
  gallery: "Screenshots",
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};

  const title = project.subtitle
    ? `${project.title}: ${project.subtitle}`
    : project.title;
  return {
    title,
    description: `${project.tagline} ${project.summary}`,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${title} · Rihaan`,
      description: project.tagline,
      url: `/projects/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Rihaan`,
      description: project.tagline,
    },
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(project.slug);
  const hasGallery = project.gallery.length > 0;

  const order = (project.caseStudyOrder ?? defaultOrder).filter(
    (id) => id !== "gallery" || hasGallery,
  );

  const meta = [
    { label: "Role", value: project.role },
    { label: "Status", value: project.status },
    { label: "Year", value: project.year },
    ...(project.team ? [{ label: "Team", value: project.team }] : []),
  ];

  return (
    <article>
      <header className="relative pt-28 pb-12 sm:pt-32">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <Link
            href="/#projects"
            className="text-muted hover:text-foreground inline-flex items-center gap-2 text-sm font-medium transition-colors"
          >
            <ArrowLeft size={16} />
            All projects
          </Link>

          <p className="eyebrow mt-10">
            {project.categories.map((category) => categoryLabels[category]).join(" / ")}
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(3.1rem,8vw,6.2rem)] leading-[0.95] text-balance">
            {project.title}
          </h1>
          {project.subtitle && (
            <p className="text-muted mt-3 text-xl sm:text-2xl">{project.subtitle}</p>
          )}
          <p className="mt-6 max-w-2xl text-xl leading-snug font-medium tracking-[-0.02em] text-balance sm:text-2xl">
            {project.tagline}
          </p>

          <dl className="mt-10 grid gap-x-8 gap-y-6 border-y py-6 sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="text-muted text-sm font-medium">{item.label}</dt>
                <dd className="mt-2 text-[0.95rem] leading-snug">{item.value}</dd>
              </div>
            ))}
          </dl>

          <ProjectActions project={project} className="mt-8" />
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <figure className="reveal" style={revealDelay(0)}>
          <div className="rounded-[2rem] border">
            <ProjectMedia
              media={project.cover}
              accent={project.accent}
              sizes="(min-width: 1280px) 1216px, 94vw"
              frameClassName="aspect-[16/10] sm:aspect-[16/9]"
              className="rounded-[2rem]"
              preload
            />
          </div>
          {project.cover.caption && (
            <figcaption className="text-muted mt-3 text-sm">
              {project.cover.caption}
            </figcaption>
          )}
        </figure>

        <nav aria-label="On this page" className="mt-10">
          <ul className="text-muted flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {order.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="hover:text-foreground underline decoration-[var(--border-strong)] underline-offset-4 transition-colors"
                >
                  {sectionLabels[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-16 space-y-20 sm:space-y-28">
          {order.map((id) => {
            switch (id) {
              case "story":
                return (
                  <section
                    key={id}
                    id="story"
                    aria-label="The problem and what I built"
                    className="grid scroll-mt-28 gap-12 lg:grid-cols-2 lg:gap-16"
                  >
                    <div>
                      <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1]">
                        The problem
                      </h2>
                      <div className="mt-6">
                        <Prose paragraphs={project.problem} />
                      </div>
                    </div>
                    <div>
                      <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1]">
                        What I built
                      </h2>
                      <div className="mt-6">
                        <Prose paragraphs={project.contribution} />
                      </div>
                      <ul
                        className="mt-6 flex flex-wrap gap-1.5"
                        aria-label="Technologies"
                      >
                        {project.tags.map((tag) => (
                          <li key={tag} className="pill">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                );

              case "how-it-works":
                return (
                  <CaseStudySection key={id} id={id} title="How it works" layout="wide">
                    <FlowDiagram
                      steps={project.approach}
                      label={`How ${project.title} works`}
                    />
                  </CaseStudySection>
                );

              case "engineering":
                return (
                  <CaseStudySection key={id} id={id} title="Engineering details">
                    <dl className="divide-y border-y">
                      {project.engineering.map((detail) => (
                        <div
                          key={detail.title}
                          className="grid gap-2 py-5 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-8"
                        >
                          <dt className="font-medium tracking-[-0.01em]">
                            {detail.title}
                          </dt>
                          <dd className="text-muted text-[0.975rem] leading-relaxed">
                            {detail.body}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </CaseStudySection>
                );

              case "results":
                return (
                  <CaseStudySection
                    key={id}
                    id={id}
                    title={order[0] === "results" ? "The result" : "Results"}
                  >
                    {project.metrics.length > 0 && (
                      <ul className="mb-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
                        {project.metrics.map((metric) => (
                          <li key={metric.label}>
                            <MetricCallout metric={metric} />
                          </li>
                        ))}
                      </ul>
                    )}

                    <p className="max-w-[68ch] text-[1.0625rem] leading-[1.75]">
                      {project.resultsSummary}
                    </p>

                    <div className="mt-10 border-l-2 border-[var(--signal)] pl-5 sm:pl-6">
                      <h3 className="text-base font-semibold">
                        What it can&rsquo;t do yet
                      </h3>
                      <ul className="text-muted mt-3 space-y-2.5 text-[0.95rem] leading-relaxed">
                        {project.limitations.map((limitation) => (
                          <li key={limitation}>{limitation}</li>
                        ))}
                      </ul>
                    </div>
                  </CaseStudySection>
                );

              case "gallery":
                return (
                  <CaseStudySection key={id} id={id} title="Screenshots" layout="wide">
                    <ul className="grid gap-8 md:grid-cols-2">
                      {project.gallery.map((media) => (
                        <li
                          key={media.src}
                          className={project.gallery.length === 1 ? "md:col-span-2" : ""}
                        >
                          <figure>
                            {media.fit === "contain" ? (
                              <ProjectMedia
                                media={media}
                                accent={project.accent}
                                sizes="(min-width: 768px) 600px, 94vw"
                                frameClassName="aspect-[16/10]"
                                className="rounded-2xl border"
                              />
                            ) : (
                              <Image
                                src={media.src}
                                alt={media.alt}
                                width={media.width}
                                height={media.height}
                                sizes="(min-width: 1280px) 600px, (min-width: 768px) 46vw, 94vw"
                                className="h-auto w-full rounded-2xl border"
                              />
                            )}
                            {media.caption && (
                              <figcaption className="text-muted mt-3 max-w-[60ch] text-sm leading-relaxed">
                                {media.caption}
                              </figcaption>
                            )}
                          </figure>
                        </li>
                      ))}
                    </ul>
                  </CaseStudySection>
                );
            }
          })}
        </div>

        <div className="mt-24 mb-24">
          <ProjectNav previous={previous} next={next} />
        </div>
      </div>
    </article>
  );
}
