"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Braces,
  CalendarDays,
  ClipboardList,
  Code2,
  Database,
  Download,
  ExternalLink,
  Layers3,
  Mail,
  MessageCircle,
  Menu,
  ServerCog,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { Button } from "@/components/ui/FormControls";
import { HeroPortrait } from "@/components/HeroPortrait";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { fetchPortfolio } from "@/lib/api";
import { caponeProjectFallbacks } from "@/lib/caponeProjectFallbacks";
import type { PortfolioData } from "@/types/portfolio";

const companyLogos: Record<string, string> = {
  XpertDigi: "/images/company-logos/8367b3b1-c4eb-4e47-8cd6-64659f312f3b-1024x298.png",
  "Technology Innovation": "/images/company-logos/1725027064685.jpg",
  "The Right Software": "/images/company-logos/trs-logo-sm.webp",
  SoftSquare: "/images/company-logos/logo-white.webp",
  Apponative: "/images/company-logos/ApponativeLogo-White-303x70-1.png",
  "TX.": "/images/company-logos/images.png",
};
const skillIcons = [Braces, Layers3, Database, ServerCog];
const focusAreas = ["AI automation", "LLMs", "SaaS", "E-commerce", "B2B", "Multi-tenant ERP"];
const whatsappPrefill = "Hello Ahmed, I have a new idea or innovation I'd like to discuss. Would you be available for a brief conversation?";
const pageSections = [
  { id: "top", label: "About" },
  { id: "expertise", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "approach", label: "Collaboration" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function PortfolioPage() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    fetchPortfolio()
      .then(setData)
      .catch((requestError: unknown) => {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load portfolio content."
        );
      });
  }, []);

  useEffect(() => {
    if (!data) return;

    const sections = pageSections
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [data]);

  const projects = useMemo(() => {
    const selectedProjectOrder = ["my-aio", "capone-established", "capone-portal", "cash-black", "the-right-apps", "moving-with-sam"];
    const projectsBySlug = new Map((data?.projects ?? []).map((project) => [project.slug, project]));
    for (const project of caponeProjectFallbacks) {
      if (!projectsBySlug.has(project.slug)) projectsBySlug.set(project.slug, project);
    }
    return selectedProjectOrder.flatMap((slug) => {
      const project = projectsBySlug.get(slug);
      return project ? [project] : [];
    });
  }, [data]);

  if (error) return <ErrorState message={error} />;
  if (!data) return <LoadingState />;

  const site = data.site;
  const navigation = [
    { label: "About", href: "#top" },
    { label: "Skills", href: "#expertise" },
    { label: "Projects", href: "#work" },
    { label: "Collaboration", href: "#approach" },
    ...site.navigation.filter((item) => item.href === "#experience" || item.href === "#contact"),
  ];
  const profile = {
    ...data.profile,
    heroImage: "/images/professional-monochrome-portrait.webp",
    workspaceImage: "/images/monochrome-developer-at-work.webp",
    whatsappNumber: data.profile.whatsappNumber || "923008467030",
    title: "Senior Full Stack Developer",
    summary:
      "Senior full-stack developer with 7+ years of experience building multi-tenant SaaS and ERP systems, AI and LLM workflow automation, e-commerce, and B2B products from requirements through production delivery.",
    experienceLabel: "7+ years",
    stats: data.profile.stats.map((stat) =>
      stat.label === "Years in product delivery"
        ? { ...stat, value: "7+" }
        : stat.label === "Selected case studies"
          ? { ...stat, value: "6" }
          : stat
    ),
  };
  const whatsappUrl = profile.whatsappNumber
    ? `https://wa.me/${profile.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappPrefill)}`
    : undefined;
  return (
    <main className="overflow-hidden bg-[#fafaf9] text-[#17191c]">
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
        <div className="mx-auto flex min-w-0 max-w-[1440px] items-center justify-between rounded-2xl border border-[#17191c]/10 bg-white/90 px-4 py-3 shadow-[0_12px_36px_rgba(8,27,51,0.08)] backdrop-blur-xl md:px-6">
          <a className="flex shrink-0 items-center gap-3" href="#top" aria-label={`${profile.name} home`}>
            <BrandMark className="brand-mark-header" />
            <span className="hidden text-sm font-extrabold tracking-[-0.03em] sm:block">
              {profile.name}
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a className="nav-link" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <span className="flex items-center gap-2 text-xs font-semibold text-black/60">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
              </span>
              {site.header.availabilityLabel}
            </span>
            <a className="button-dark" href="#contact">
              {site.header.contactCta} <ArrowUpRight className="size-4" />
            </a>
          </div>

          <Button
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-[#17191c] text-white sm:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            variant="unstyled"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>

        {menuOpen && (
          <nav className="mx-auto mt-2 grid max-w-[1440px] gap-1 rounded-3xl bg-[#17191c] p-4 text-white shadow-2xl sm:hidden">
            {navigation.map((item) => (
              <a
                className="rounded-2xl px-4 py-3 text-lg font-semibold hover:bg-white/10"
                href={item.href}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <nav className="section-dot-nav" aria-label="Page sections">
        {pageSections.map(({ id, label }) => (
          <a
            aria-current={activeSection === id ? "location" : undefined}
            aria-label={`${label}${activeSection === id ? ", current section" : ""}`}
            className="section-dot-link"
            href={`#${id}`}
            key={id}
            title={label}
          >
            <span className="section-dot" />
          </a>
        ))}
      </nav>

      <section className="hero-section relative min-h-[760px] px-5 pb-16 pt-28 text-white md:px-8" id="top">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-55" />
        <div aria-hidden="true" className="hero-orbs pointer-events-none absolute inset-0 overflow-hidden">
          <span className="hero-orb hero-orb-one" />
          <span className="hero-orb hero-orb-two" />
          <span className="hero-orb hero-orb-three" />
          <span className="hero-orb hero-orb-four" />
        </div>
        <div className="relative mx-auto grid min-w-0 max-w-[1440px] items-center gap-12 xl:grid-cols-[1.15fr_0.85fr] xl:gap-20">
          <div className="min-w-0 pt-6">
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <span className="h-px w-10 bg-[#a8b5ff]/70" />
              <span className="text-sm font-bold tracking-[0.04em] text-white">{profile.title}</span>
              <span className="hero-tenure-badge" aria-label="More than seven years of experience">
                <strong>7+</strong>
                <span>years<br />experience</span>
              </span>
            </div>

            <h1 className="max-w-full break-words text-[clamp(2.5rem,7.4vw,7.5rem)] font-extrabold leading-[0.91] tracking-[-0.07em] xl:max-w-5xl">
              {site.hero.headline}
              <span className="block font-extrabold text-[#a8b5ff]">{site.hero.headlineAccent}</span>
            </h1>

            <div className="mt-10 grid min-w-0 gap-8 border-t border-white/15 pt-7 xl:grid-cols-[1fr_1fr] xl:gap-12">
              <p className="min-w-0 max-w-md text-xl font-semibold leading-relaxed tracking-[-0.03em] md:text-2xl">
                {profile.eyebrow}
              </p>
              <div className="min-w-0">
                <p className="w-full min-w-0 max-w-xl break-words text-base leading-7 text-white/65">{profile.summary}</p>
                <div className="hero-capability-line mt-6" aria-label="Full-stack delivery experience">
                  <span className="hero-capability-label">End-to-end delivery</span>
                  <span>Product interfaces</span>
                  <span>APIs & integrations</span>
                  <span>Data & architecture</span>
                </div>
              </div>
            </div>
            <div className="hero-actions mt-6 flex w-full min-w-0 max-w-full flex-wrap gap-2 pb-1 md:flex-nowrap">
              <a className="button-dark hero-button hero-button-compact shrink-0 whitespace-nowrap" href="#work">
                {site.hero.primaryCta} <ArrowDown className="size-4" />
              </a>
              {/* <a className="button-light hero-button-light hero-button-compact shrink-0 whitespace-nowrap" href={profile.resumeUrl} download>
                {site.hero.resumeCta} <Download className="size-4" />
              </a> */}
              {profile.linkedinUrl && (
                <a className="button-light hero-button-light hero-button-compact shrink-0 whitespace-nowrap" href={profile.linkedinUrl} rel="noreferrer" target="_blank">
                  LinkedIn <ArrowUpRight className="size-4" />
                </a>
              )}
              {profile.githubUrl && (
                <a className="button-light hero-button-light hero-button-compact shrink-0 whitespace-nowrap" href={profile.githubUrl} rel="noreferrer" target="_blank">
                  GitHub <Code2 aria-hidden="true" className="size-4" />
                </a>
              )}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[440px] xl:translate-y-8">
            <HeroPortrait
              alt={`${profile.name}, ${profile.title}`}
              priority
              src={profile.heroImage}
            />
            <div className="mx-auto mt-2 max-w-[390px] px-5 pt-4 md:mx-5">
              <div className="flex items-center gap-2 text-[#a8b5ff]">
                <Sparkles className="size-4 shrink-0" />
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">{site.hero.currentFocusLabel}</p>
              </div>
              <p className="mt-2 text-base font-bold leading-6 text-white">{site.hero.currentFocus}</p>
              <p className="mt-2 text-xs leading-5 text-white/55">{focusAreas.join(" · ")}</p>
            </div>
            <div className="mx-auto mt-5 max-w-[390px] border-t border-white/10 px-5 pt-4 text-right text-white md:mx-5 lg:mt-[4.0625rem]">
              <p className="text-xl font-extrabold tracking-[-0.04em]">{profile.name}</p>
              <p className="mt-1 text-[11px] text-[#e4e7f0]">{profile.title} · {profile.experienceLabel}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f1f3f8]" id="expertise">
        <div className="section-shell">
          <SectionIntro {...site.sections.expertise} index="01" />

          <div className="mt-16 grid border-l border-t border-black/20 md:grid-cols-2 lg:grid-cols-4">
            {data.skillGroups.map((group, index) => {
              const Icon = skillIcons[index % skillIcons.length];
              return (
                <article className="group border-b border-r border-black/15 p-7 transition-colors hover:bg-white/70 md:p-8" key={group.title}>
                  <div className="mb-16 grid size-12 place-items-center rounded-2xl border border-[#536dfe]/20 bg-white text-[#536dfe] shadow-sm transition-transform group-hover:-translate-y-1">
                    <Icon className="size-5" />
                  </div>
                  <p className="mb-2 text-xs font-black text-[#536dfe]">0{index + 1}</p>
                  <h3 className="text-2xl font-extrabold tracking-[-0.04em]">{group.title}</h3>
                  <p className="mt-4 min-h-20 text-sm leading-6 text-black/60">{group.description}</p>
                  <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 text-sm font-bold">
                    {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell" id="work">
        <SectionIntro {...site.sections.work} index="02" />

        <div className="project-showcase mx-auto mt-12 grid max-w-[1400px] gap-6 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10">
          <div className="project-index-list" aria-label="Choose a project">
            <p className="mb-3 px-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#17191c]/45">Selected work</p>
            {projects.map((project, index) => (
              <Button
                aria-pressed={selectedProjectIndex === index}
                className="project-index-button"
                key={project.slug}
                onClick={() => setSelectedProjectIndex(index)}
                type="button"
                variant="unstyled"
              >
                <span className="project-index-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0 text-left">
                  <span className="block truncate text-sm font-extrabold">{project.title}</span>
                  <span className="mt-1 block truncate text-[11px] text-current/55">{project.category}</span>
                </span>
              </Button>
            ))}
          </div>

          {projects[selectedProjectIndex] && (
            <article className="featured-project">
              <div className="featured-project-image">
                <div className="featured-project-windowbar" aria-hidden="true">
                  <span /><span /><span />
                  <span className="ml-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#17191c]/50">
                    {projects[selectedProjectIndex].category}
                  </span>
                </div>
                <ProjectGallery project={projects[selectedProjectIndex]} />
              </div>
              <div className="featured-project-copy">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="role-pill">{projects[selectedProjectIndex].company || "Selected work"}</span>
                  <span className="role-pill">{projects[selectedProjectIndex].role || site.projectLabels.fallbackRole}</span>
                </div>
                <h3 className="mt-5 text-3xl font-extrabold tracking-[-0.05em] md:text-4xl">
                  {projects[selectedProjectIndex].title}
                </h3>
                <div className="project-overview mt-5">
                  <p className="project-content-label">Overview</p>
                  <p className="project-description">{projects[selectedProjectIndex].description}</p>
                </div>
                {projects[selectedProjectIndex].contributions?.length ? (
                  <div className="mt-6">
                    <p className="project-content-label">Selected contributions</p>
                    <ul className="project-contributions mt-3">
                      {projects[selectedProjectIndex].contributions.slice(0, 2).map((item, index) => (
                        <li key={item}>
                          <span aria-hidden="true" className="project-contribution-number">0{index + 1}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {projects[selectedProjectIndex].impact && (
                  <div className="project-outcome mt-6">
                    <p className="project-outcome-label">Project outcome</p>
                    <p className="project-outcome-copy">{projects[selectedProjectIndex].impact}</p>
                  </div>
                )}
                <div className="mt-6 flex flex-wrap gap-2">
                  {projects[selectedProjectIndex].stack.map((technology) => (
                    <span className="tech-pill" key={technology}>{technology}</span>
                  ))}
                </div>
                {projects[selectedProjectIndex].url && (
                  <a className="button-dark mt-7 w-fit" href={projects[selectedProjectIndex].url} rel="noreferrer" target="_blank">
                    Visit project <ArrowUpRight className="size-4" />
                  </a>
                )}
              </div>
            </article>
          )}
        </div>
      </section>

      <section className="bg-[#f5f6f8]" id="approach">
        <div className="section-shell">
          <div className="grid gap-10 border-t border-[#17191c]/15 pt-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:items-center lg:gap-16">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#536dfe]">Process</p>
              <div className="mt-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#17191c]/50">Full-stack product delivery</p>
                <h2 className="mt-5 max-w-3xl text-5xl font-extrabold leading-[0.97] tracking-[-0.06em] md:text-7xl">Your product, from first brief to launch.</h2>
                <p className="mt-6 max-w-2xl text-sm leading-7 text-[#17191c]/65">Work directly with a senior full-stack developer who takes your project from initial requirements through technical planning, frontend and backend development, testing, and production release. You get clear ownership and one point of contact throughout.</p>
              </div>
            </div>
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-[2rem] border border-black/10 bg-[#deddda] shadow-[0_18px_45px_rgba(0,0,0,0.12)] lg:mx-0 lg:max-w-[360px] lg:justify-self-end">
              <Image
                alt={`${profile.name} working at his laptop in a workspace`}
                className="object-cover"
                fill
                sizes="(max-width: 1024px) 220px, 18vw"
                src="/images/monochrome-developer-workspace-portrait.webp"
              />
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <CollaborationCard
              number="01"
              kind="discovery"
              title="Shape the right solution"
              body="Partner with business analysts and stakeholders to clarify needs, map workflows, and agree on what success looks like."
              tags={["Requirements", "User stories", "Planning"]}
            />
            <CollaborationCard
              number="02"
              kind="delivery"
              title="Build across the stack"
              body="Turn the agreed scope into a cohesive product, from responsive interfaces and APIs to data and integrations."
              tags={["Frontend", "Backend", "Integrations"]}
            />
            <CollaborationCard
              number="03"
              kind="quality"
              title="Validate before release"
              body="Work alongside QA to review edge cases, resolve issues, and make sure each feature is ready for real users."
              tags={["QA partnership", "Code review", "Release"]}
            />
          </div>
        </div>
      </section>

      <section className="bg-[#17191c] text-white" id="experience">
        <div className="section-shell">
          <SectionIntro dark {...site.sections.experience} index="03" body="Seven years of full-stack product delivery, from early API and interface work to owning complete features and production systems across SaaS, commerce, ERP, banking, logistics, and automation." />

          <div className="mt-12 border-t border-white/10 py-7 md:mt-14 md:py-8">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-bold text-white">Companies I’ve worked for</p>
                <p className="mt-1 text-xs leading-5 text-white/45">Contributing to product and engineering teams across SaaS, commerce, ERP, finance, and logistics.</p>
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/35">Employment history</span>
            </div>

            <div className="company-logo-marquee" aria-label="Companies Ahmed has worked with">
              <div className="company-logo-marquee-track">
                {[0, 1].map((copy) => (
                  <div className="company-logo-marquee-group" key={copy} aria-hidden={copy === 1}>
                    {Object.entries(companyLogos).map(([company, logo]) => (
                      <div className="company-logo-card" key={company}>
                        {company === "The Right Software" ? (
                          <div className="company-logo-light-tile">
                            <Image alt={`${company} logo`} className="h-full w-full object-contain" height={48} src={logo} width={184} />
                          </div>
                        ) : (
                          <Image
                            alt={`${company} logo`}
                            className={company === "Technology Innovation" || company === "TX." ? "size-16 object-contain" : "h-12 w-44 object-contain"}
                            height={company === "Technology Innovation" || company === "TX." ? 80 : 48}
                            src={logo}
                            width={company === "Technology Innovation" || company === "TX." ? 80 : 224}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3 border-t border-white/15">
            {data.experiences.map((experience, index) => (
              <article className="experience-row" key={`${experience.company}-${experience.period}`}>
                <div className="text-xs font-bold text-[#a8b5ff]">0{index + 1}</div>
                <div>
                  <h3 className="text-2xl font-extrabold tracking-[-0.04em] md:text-3xl">{experience.company}</h3>
                  {/* <p className="mt-1 text-sm text-white/45">{experience.location}</p> */}
                </div>
                <div>
                  <p className="font-bold">{experience.role}</p>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-white/55">{experience.summary}</p>
                  <ul className="mt-4 grid gap-2 text-sm text-white/70">
                    {experience.highlights.map((highlight) => (
                      <li className="flex gap-3" key={highlight}>
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#a8b5ff]" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-sm font-semibold text-white/50 lg:text-right">{experience.period}</div>
              </article>
            ))}
          </div>

          <div className="mt-20 grid overflow-hidden rounded-[2rem] border border-black/10 bg-[#f4f2ed] text-[#17191c] shadow-[0_24px_70px_rgba(0,0,0,0.18)] lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative min-h-[460px] bg-[#e5e2dc] lg:min-h-[560px]">
              <Image
                alt={`${profile.name} working at a laptop in an office`}
                className="object-cover object-[center_15%]"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                src={profile.workspaceImage}
              />
            </div>
            <div className="flex flex-col justify-between p-8 md:p-12 lg:p-16">
              <blockquote className="font-serif text-4xl leading-tight tracking-[-0.04em] text-[#17191c] md:text-5xl">
                &ldquo;{site.feature.quote} <span className="italic text-[#536dfe]">{site.feature.emphasis}</span>&rdquo;
              </blockquote>
              <div className="mt-14 grid gap-6 border-t border-black/10 pt-7 sm:grid-cols-3">
                {profile.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-extrabold text-[#536dfe]">{stat.value}</p>
                    <p className="mt-1 text-xs text-[#17191c]/55">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="bg-[#fafaf9]" id="contact">
        <div className="section-shell">
          <div className="grid overflow-hidden rounded-[2.5rem] bg-[#17191c] text-white lg:grid-cols-[0.8fr_1.2fr]">
            <div className="relative flex flex-col justify-between overflow-hidden border-b border-white/10 bg-[#17191c] p-8 md:p-12 lg:border-b-0 lg:border-r lg:p-14">
              <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full border border-white/[0.06]" />
              <div className="pointer-events-none absolute -right-4 -top-8 size-44 rounded-full border border-[#a8b5ff]/10" />
              <div className="relative">
                <div className="mb-10 text-[#a8b5ff]">
                  <CalendarDays aria-hidden="true" className="size-6" />
                </div>
                <p className="eyebrow-dark">{site.contact.eyebrow}</p>
                <h2 className="mt-5 text-5xl font-extrabold leading-[0.98] tracking-[-0.06em] md:text-6xl">
                  {site.contact.title}
                </h2>
                <p className="mt-6 max-w-md leading-7 text-white/55">
                  {site.contact.body}
                </p>
              </div>
              <div className="relative mt-16 grid gap-4 text-sm text-white/65">
                <a className="flex items-center gap-3 transition hover:text-white" href={`mailto:${profile.email}`}>
                  <Mail className="size-4 text-[#a8b5ff]" /> {profile.email}
                </a>
                {whatsappUrl && <a className="flex items-center gap-3 transition hover:text-white" href={whatsappUrl} rel="noreferrer" target="_blank">
                  <MessageCircle aria-hidden="true" className="size-4 text-[#a8b5ff]" /> WhatsApp
                </a>}
                <span className="flex items-center gap-3"><Sparkles className="size-4 text-[#a8b5ff]" /> {profile.availability}</span>
              </div>
            </div>
            <div className="p-8 md:p-12 lg:p-14">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#fafaf9] px-5 pb-8 md:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 border-t border-black/15 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-serif text-4xl italic tracking-[-0.04em]">{profile.name}</p>
            <p className="mt-2 text-xs text-black/45">{profile.title} · {profile.experienceLabel}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-bold">
            {profile.linkedinUrl && (
              <a className="inline-flex items-center gap-2 hover:text-[#536dfe]" href={profile.linkedinUrl} rel="noreferrer" target="_blank">
                LinkedIn <ExternalLink className="size-3.5" />
              </a>
            )}
            {profile.githubUrl && (
              <a className="inline-flex items-center gap-2 hover:text-[#536dfe]" href={profile.githubUrl} rel="noreferrer" target="_blank">
                GitHub <ExternalLink className="size-3.5" />
              </a>
            )}
            <a className="inline-flex items-center gap-2 hover:text-[#536dfe]" href={`mailto:${profile.email}`}>
              <Mail className="size-3.5" /> {profile.email}
            </a>
            <a className="inline-flex items-center gap-2 hover:text-[#536dfe]" href="#top">
              {site.footer.backToTopLabel} <ExternalLink className="size-3.5" />
            </a>
          </div>
        </div>
      </footer>
      {whatsappUrl && <WhatsAppFloat href={whatsappUrl} />}
    </main>
  );
}

const projectGalleryImages: Record<string, string[]> = {
  "my-aio": [
    "/images/project-gallery/my-aio/03.png",
    "/images/project-gallery/my-aio/04.jpg",
    "/images/project-gallery/my-aio/05.jpg",
    "/images/project-gallery/my-aio/06.jpg",
    "/images/project-gallery/my-aio/02.jpg",
  ],
  "capone-established": [
    "/images/project-gallery/capone-established/01.jpg",
    "/images/project-gallery/capone-established/02.jpg",
    "/images/project-gallery/capone-established/03.jpg",
  ],
  "capone-portal": [
    "/images/project-gallery/capone-portal/07.png",
    "/images/project-gallery/capone-portal/01.jpg",
    "/images/project-gallery/capone-portal/08.png",
    "/images/project-gallery/capone-portal/02.jpg",
    "/images/project-gallery/capone-portal/03.jpg",
    "/images/project-gallery/capone-portal/04.jpg",
    "/images/project-gallery/capone-portal/05.jpg",
    "/images/project-gallery/capone-portal/06.jpg",
  ],
  "cash-black": [
    "/images/project-gallery/cash-black/03.jpg",
    "/images/project-gallery/cash-black/04.jpg",
    "/images/project-gallery/cash-black/05.jpg",
    "/images/project-gallery/cash-black/06.jpg",
    "/images/project-gallery/cash-black/07.jpg",
    "/images/project-gallery/cash-black/01.png",
    "/images/project-gallery/cash-black/02.png",
  ],
  "the-right-apps": ["/images/project-gallery/the-right-apps/01.png"],
  "moving-with-sam": [
    "/images/project-gallery/moving-with-sam/01.jpg",
    "/images/project-gallery/moving-with-sam/02.jpg",
    "/images/project-gallery/moving-with-sam/03.jpg",
    "/images/project-gallery/moving-with-sam/04.jpg",
    "/images/project-gallery/moving-with-sam/05.jpg",
  ],
};

function CollaborationCard({
  number,
  kind,
  title,
  body,
  tags,
}: {
  number: string;
  kind: "discovery" | "delivery" | "quality";
  title: string;
  body: string;
  tags: string[];
}) {
  const Icon = kind === "discovery" ? ClipboardList : kind === "delivery" ? Code2 : ShieldCheck;

  return (
    <article className="collaboration-card">
      <div className="flex items-center justify-between">
        <div className="collaboration-icon"><Icon aria-hidden="true" className="size-5" /></div>
        <span className="text-xs font-black tracking-[0.12em] text-[#536dfe]">{number}</span>
      </div>
      <h3 className="mt-8 text-xl font-extrabold tracking-[-0.035em] text-[#17191c]">{title}</h3>
      <p className="mt-3 min-h-20 text-sm leading-6 text-[#17191c]/65">{body}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => <span className="collaboration-tag" key={tag}>{tag}</span>)}
      </div>
    </article>
  );
}

function ProjectGallery({ project }: { project: PortfolioData["projects"][number] }) {
  const images = (projectGalleryImages[project.slug] ?? [project.image?.trim() ?? ""])
    .map((image) => image.trim())
    .filter(Boolean);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [project.slug]);

  if (!images.length) return null;
  const activeSource = images[activeImage] ?? images[0];
  if (!activeSource) return null;
  const galleryAspect = project.slug === "my-aio" ? "aspect-[2.3]" : "aspect-[1.9]";

  function showImage(direction: -1 | 1) {
    setActiveImage((current) => (current + direction + images.length) % images.length);
  }

  return (
    <div className={`relative mx-auto ${galleryAspect} w-full max-w-[780px] overflow-hidden rounded-xl border border-[#17191c]/10 bg-[#f0f0ee] shadow-[0_10px_28px_rgba(23,25,28,0.1)]`}>
      <Image
        key={activeSource}
        alt={`${project.title} screenshot ${activeImage + 1} of ${images.length}`}
        className="object-contain p-1 transition-opacity duration-300"
        fill
        sizes="(max-width: 767px) 94vw, 900px"
        src={activeSource}
      />
      {images.length > 1 && (
        <>
          <Button aria-label={`Previous ${project.title} screenshot`} className="gallery-arrow left-3" onClick={() => showImage(-1)} type="button" variant="unstyled">
            <ArrowLeft className="size-4" />
          </Button>
          <Button aria-label={`Next ${project.title} screenshot`} className="gallery-arrow right-3" onClick={() => showImage(1)} type="button" variant="unstyled">
            <ArrowRight className="size-4" />
          </Button>
          <span className="gallery-count">{String(activeImage + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
        </>
      )}
    </div>
  );
}

function SectionIntro({
  index,
  kicker,
  title,
  body,
  dark = false,
}: {
  index: string;
  kicker: string;
  title: string;
  body: string;
  dark?: boolean;
}) {
  return (
    <div className={`grid gap-8 border-t pt-6 lg:grid-cols-[0.3fr_1.25fr_0.65fr] ${dark ? "border-white/15" : "border-black/15"}`}>
      <p className={`text-xs font-black ${dark ? "text-[#a8b5ff]" : "text-[#536dfe]"}`}>{index}</p>
      <div>
        <p className={`text-xs font-extrabold uppercase tracking-[0.18em] ${dark ? "text-white/45" : "text-black/45"}`}>{kicker}</p>
        <h2 className="mt-5 max-w-3xl text-5xl font-extrabold leading-[0.97] tracking-[-0.06em] md:text-7xl">{title}</h2>
      </div>
      <p className={`max-w-md self-end text-sm leading-7 ${dark ? "text-white/50" : "text-black/55"}`}>{body}</p>
    </div>
  );
}

function LoadingState() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f7f7f5] p-6 text-[#17191c]">
      <div className="text-center">
        <BrandMark className="brand-mark-loading mx-auto mb-5 animate-pulse" />
        <p className="text-sm font-bold">Loading portfolio</p>
      </div>
    </main>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <main className="error-page">
      <div aria-hidden="true" className="hero-grid error-page-grid" />
      <div className="error-shell">
        <a aria-label="Ahmed Fayyaz portfolio" className="error-brand" href="/">
          <BrandMark className="brand-mark-error" />
          <span>
            <strong>Ahmed Fayyaz</strong>
            <small>Portfolio</small>
          </span>
        </a>

        <section aria-labelledby="error-title" className="error-card">
          <div className="error-status">
            <span aria-hidden="true" />
            Temporary connection issue
          </div>

          <div className="error-symbol" aria-hidden="true">
            <Code2 className="size-6" />
          </div>

          <p className="error-eyebrow">Portfolio unavailable</p>
          <h1 id="error-title">I couldn't load this page.</h1>
          <p className="error-description">
            The portfolio content isn't responding right now. Please try again in a moment, or get in touch by email.
          </p>

          <div className="error-actions">
            <Button className="error-retry" onClick={() => window.location.reload()} type="button" variant="unstyled">
              Try again <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
            <a className="error-contact" href="mailto:ahmedfayyaz7891@gmail.com">
              <Mail aria-hidden="true" className="size-4" /> Email Ahmed
            </a>
          </div>

          <details className="error-details">
            <summary>Technical details</summary>
            <p>{message}</p>
          </details>
        </section>

        <p className="error-footer">Thanks for your patience.</p>
      </div>
    </main>
  );
}

function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span aria-label="Ahmed Fayyaz monogram" className={`brand-mark ${className}`} role="img">
      <svg fill="none" viewBox="0 0 48 48">
        <defs>
          <linearGradient id="af-mark-background" x1="4" x2="44" y1="4" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#333947" />
            <stop offset=".52" stopColor="#20242d" />
            <stop offset="1" stopColor="#12151b" />
          </linearGradient>
          <linearGradient id="af-mark-silver" x1="12" x2="35" y1="12" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#c4cde4" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="46" height="46" rx="15" fill="url(#af-mark-background)" stroke="#dbe2f3" strokeOpacity=".38" />
        <rect x="4" y="4" width="40" height="40" rx="12" stroke="white" strokeOpacity=".08" />
        <path d="m9.5 32 8-19h3l7.2 19m-15-7h11.5" stroke="url(#af-mark-silver)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" />
        <path d="M26 13h12M26 13v19m0-10h9" stroke="#aab8e3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" />
      </svg>
    </span>
  );
}
// So now decrease the size of the picture of my, on the top one, and the buttons should be show in a single line, like Explore my work, Download CV, LinkedIn. It should show in a single row. And the animation strip showing on the bottom, which is animation from left to right for technology, software, like the companies. Remove that. I don't want it anymore. And the other one is that from backend foundations to full product ownership, there is a content written on the right. It's a same year plus year progression from Laravel API. It's not a specific for Laravel. It's a full stack. So you have to deal it according to that and enhance the UI more in a better way, in a professional manner, please. And at the bottom, please also add my email address, like there is already LinkedIn, GitHub, resume. So you have to also add the email and provide, right down there a WhatsApp icon that can open the WhatsApp platform, having my number, which is I have attached in it. And I think you have to remove the resume option, as the portfolio, I think, should not hold the resume. So you can remove this, and there should be a WhatsApp icon on the left side, left bottom side. So that show, on that click, it could navigate to my inbox.
