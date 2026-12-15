"use client";

import { MotionConfig, motion } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import { links } from "@/lib/link-items";
import type { GitHubOverviewPayload, HackatimePayload } from "@/lib/portfolio-types";
import { githubUrl, linkedinUrl } from "@/lib/site-config";

const GithubOverviewBento = dynamic(
  () =>
    import("@/components/portfolio/github-overview-bento").then(
      (m) => m.GithubOverviewBento,
    ),
  { ssr: false },
);

const ProjectsGrid = dynamic(
  () =>
    import("@/components/portfolio/projects-grid").then((m) => m.ProjectsGrid),
  { ssr: false },
);

const RetroTerminalSection = dynamic(
  () =>
    import("@/components/portfolio/retro-terminal-section").then(
      (m) => m.RetroTerminalSection,
    ),
  { ssr: false },
);

const executionSnapshot = [
  {
    title: "Product and Platform Delivery",
    text: "I build applications that balance user experience, maintainable architecture, and practical business operations.",
  },
  {
    title: "APIs, Webhooks, and External Systems",
    text: "I integrate payment flows, REST APIs, webhook processing, and third-party services into stable backend workflows.",
  },
  {
    title: "Linux VPS Deployment Ownership",
    text: "I manage deployment tasks such as SSH, Nginx, SSL, DNS, and release validation for production-ready delivery.",
  },
] as const;

const highlights = [
  {
    title: "Full-Stack Delivery",
    text: "I build production features end to end across frontend, backend, integrations, and deployment workflows.",
  },
  {
    title: "Business-Focused Engineering",
    text: "My work is shaped by reliability, maintainability, and practical outcomes instead of demo-driven complexity.",
  },
  {
    title: "Linux VPS Operations",
    text: "I handle SSH access, Nginx, SSL, DNS, release checks, and production deployments for real client systems.",
  },
  {
    title: "Integration Experience",
    text: "I work with REST APIs, webhooks, payment flows, Supabase, Firebase, and database-backed application logic.",
  },
] as const;

type HomeFaqItem = {
  question: string;
  answer: string;
  ctaHref?: string;
  ctaLabel?: string;
};

const faqItems: HomeFaqItem[] = [
  {
    question: "What type of work do you take on?",
    answer:
      "I work on full-stack applications, API integrations, internal tools, reservation systems, lead-generation platforms, and production improvements for existing codebases.",
  },
  {
    question: "Do you handle infrastructure and deployment?",
    answer:
      "Yes. I regularly manage Linux VPS deployments, SSH access, Nginx configuration, SSL, domain setup, and production release checks.",
  },
  {
    question: "Can you work with an existing codebase?",
    answer:
      "Yes. I can audit, stabilize, extend, or refactor an existing system without forcing unnecessary rewrites.",
  },
  {
    question: "How can we start?",
    answer:
      "Send a clear project inquiry through the contact form or email me directly. I will respond with the next practical step.",
    ctaHref: "/contact",
    ctaLabel: "Open Contact",
  },
];

type HomePageClientProps = {
  initialHackatime?: HackatimePayload | null;
  initialGitHubOverview?: GitHubOverviewPayload | null;
};

export function HomePageClient({
  initialHackatime,
  initialGitHubOverview,
}: HomePageClientProps) {
  return (
    <div className="-mt-3 space-y-8 pb-16 sm:mt-0 sm:space-y-14">
      <header className="flex flex-col items-center space-y-5 text-center">
        <Image
          src="/myprofile2.png"
          alt="Daniel Hachac Salas"
          width={320}
          height={320}
          priority
          className="h-48 w-48 rounded-full border border-border object-cover object-top sm:h-64 sm:w-64 md:h-72 md:w-72"
        />
        <h1 className="text-4xl font-semibold tracking-tight">Daniel Salas</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Full-stack developer. I build maintainable applications and
          integrations, and run the infrastructure they ship on: Linux VPS,
          Nginx, SSL, and production releases. Practical execution, no
          inflated promises.
        </p>
        <p className="font-mono text-sm">
          Architect · Integrate · Deploy · Maintain
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/contact">Contact Me</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/project">View Projects</Link>
          </Button>
        </div>
      </header>

      <section className="space-y-4 border-t border-border pt-10" data-home-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Execution Snapshot
        </h2>
        <MotionConfig reducedMotion="user">
        <ol className="divide-y divide-border border-y border-border">
          {executionSnapshot.map((item, i) => (
            <motion.li
              key={item.title}
              className="grid gap-1 py-5 sm:grid-cols-[3rem_1fr] sm:gap-4"
              initial={{ opacity: 0, x: 120 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: "easeOut" }}
            >
              <span className="font-mono text-sm text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="space-y-1">
                <h3 className="text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
        </MotionConfig>
      </section>

      <section className="space-y-4 border-t border-border pt-10" data-home-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Core Strengths
        </h2>
        <MotionConfig reducedMotion="user">
          <div className="flex snap-x gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                className="w-64 shrink-0 snap-start lg:w-auto"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              >
                <Card className="h-full w-full border border-border bg-card shadow-retro-md retro-press">
                  <Card.Header>
                    <Card.Title className="font-display text-lg uppercase">
                      {item.title}
                    </Card.Title>
                  </Card.Header>
                  <Card.Content>
                    <p className="text-sm font-medium leading-relaxed">
                      {item.text}
                    </p>
                  </Card.Content>
                </Card>
              </motion.div>
            ))}
          </div>
        </MotionConfig>
      </section>

      <section className="space-y-4 border-t border-border pt-10" data-home-reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="projects" className="scroll-mt-24 font-display text-3xl uppercase sm:text-4xl">
            Featured Projects
          </h2>
          <Button
            asChild
            variant="secondary"
            className="w-full border border-border shadow-retro-sm sm:w-auto uppercase"
          >
            <Link href="/project">View All</Link>
          </Button>
        </div>
        <ProjectsGrid compact limit={3} />
      </section>

      <section className="space-y-4 border-t border-border pt-10" data-home-reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-3xl uppercase sm:text-4xl">
            Blog
          </h2>
          <Button
            asChild
            variant="secondary"
            className="w-full border border-border shadow-retro-sm sm:w-auto uppercase"
          >
            <Link href="/blog">Coming Soon</Link>
          </Button>
        </div>
        <Card className="border border-border bg-card shadow-retro-md">
          <Card.Content className="space-y-3">
            <p className="font-display text-2xl uppercase">Editorial Queue</p>
            <p className="font-medium leading-relaxed">
              The public blog is intentionally paused while the new admin
              workflow is being prepared. The first entries will focus on real
              deployment, integration, and product-delivery notes.
            </p>
          </Card.Content>
        </Card>
      </section>

      <section className="space-y-4 border-t border-border pt-10" data-home-reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-3xl uppercase sm:text-4xl">
            Github Stats
          </h2>
          <Button
            asChild
            variant="secondary"
            className="w-full border border-border shadow-retro-sm sm:w-auto uppercase"
          >
            <Link href={githubUrl} target="_blank" rel="noreferrer noopener">
              View Full GitHub Profile
            </Link>
          </Button>
        </div>
        <p className="font-bold uppercase text-muted-foreground">
          Followers, repositories, language mix, and activity patterns from the
          public GitHub profile.
        </p>
        <GithubOverviewBento stats={initialGitHubOverview ?? null} />
      </section>

      <div data-home-reveal>
        <RetroTerminalSection />
      </div>

      <section className="space-y-4 border-t border-border pt-10" data-home-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Connect Hub
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {links.map((item) => (
            <Card
              key={item.name}
              className="flex h-full w-full flex-col border border-border bg-card shadow-retro-md retro-press"
            >
              <Card.Header className="min-h-36 flex-1">
                <Card.Title className="font-display text-xl uppercase">
                  {item.name}
                </Card.Title>
                <Card.Description className="mt-2 text-base leading-relaxed">
                  {item.description}
                </Card.Description>
              </Card.Header>
              <Card.Content className="pt-0">
                <Button
                  asChild
                  className="w-full border border-border shadow-retro-sm uppercase"
                >
                  <Link
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noreferrer noopener"
                        : undefined
                    }
                  >
                    Open Link
                  </Link>
                </Button>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <section
        className="border-t border-border pt-10"
        data-home-reveal
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-3">
            <h2 className="font-display text-3xl uppercase text-foreground sm:text-4xl md:text-5xl">
              Let&apos;s Build
            </h2>
            <p className="max-w-xl text-sm font-medium leading-relaxed text-muted-foreground sm:text-base">
              If you need help shipping a feature, integrating a backend, or
              getting a VPS deployment into production, send the project details
              and I will respond with the next practical step.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              asChild
              className="w-full border border-border bg-card px-6 py-3 font-black uppercase text-card-foreground shadow-retro retro-press sm:w-auto"
            >
              <Link href="/contact">Contact Me</Link>
            </Button>
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="w-full border border-border px-6 py-3 font-black uppercase shadow-retro retro-press sm:w-auto"
            >
              <Link href={linkedinUrl} target="_blank" rel="noreferrer noopener">
                LinkedIn
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-10" data-home-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">FAQ</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqItems.map((item) => (
            <Card
              key={item.question}
              className="flex h-full w-full flex-col border border-border bg-card shadow-retro-md retro-press"
            >
              <Card.Header>
                <Card.Title className="font-display text-xl uppercase">
                  {item.question}
                </Card.Title>
              </Card.Header>
              <Card.Content className="flex flex-1 flex-col gap-3">
                <p className="font-medium leading-relaxed">{item.answer}</p>
                {item.ctaHref && item.ctaLabel ? (
                  <Button
                    asChild
                    className="mt-auto w-full border border-border shadow-retro-sm sm:w-auto uppercase"
                  >
                    <Link href={item.ctaHref}>{item.ctaLabel}</Link>
                  </Button>
                ) : null}
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
