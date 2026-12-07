import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  GraduationCap,
  Linkedin,
  Mail,
  Play,
} from "lucide-react";

import portraitUrl from "../img/parag-shewale.jpg?url";
import degreeUrl from "../img/college degree.pdf?url";
import mentorAwardUrl from "../img/Student Mentor Award - Fa by iScanner.pdf?url";

const C = {
  void_: "#0A0A0D",
  panel: "#17171C",
  bone: "#F3F0E8",
  signal: "#FF3B5C",
  practical: "#E3A34E",
  static_: "#858590",
} as const;

const MONO = "'JetBrains Mono', monospace";
const DISPLAY = "'Antonio', sans-serif";
const BODY = "'DM Sans', sans-serif";

const EMAIL = "paragshewale985@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/parag-shewale-9856032ab/";
const YOUTUBE = "https://www.youtube.com/channel/UCyB8uaEhIiBbwzn0F3nD8fA";
const MOVE_ON = "https://www.youtube.com/watch?v=YLi9uxVK8XQ";

const NAV_SECTIONS = [
  { id: "hero", label: "HOME", bg: "#1B151A" },
  { id: "work", label: "WORK", bg: "#131520" },
  { id: "about", label: "ABOUT", bg: "#131B13" },
  { id: "contact", label: "CONTACT", bg: "#1B1318" },
];

const TOOLS = [
  "Premiere Pro",
  "After Effects",
  "DaVinci Resolve",
  "Avid Media Composer",
  "Avid Pro Tools",
  "Photoshop",
];

const GLOBAL_CSS = `
  ::selection { background: rgba(255, 59, 92, .34); color: inherit; }
  html { scrollbar-width: none; scroll-behavior: smooth; }
  html::-webkit-scrollbar { display: none; }
  body { margin: 0; background: ${C.void_}; }

  @keyframes rgb-split {
    0%, 100% { filter: none; }
    25% { filter: drop-shadow(-4px 0 rgba(255,59,92,.75)) drop-shadow(4px 0 rgba(0,210,235,.45)); }
    55% { filter: drop-shadow(5px 0 rgba(255,59,92,.6)) drop-shadow(-5px 0 rgba(0,210,235,.35)); }
    80% { filter: drop-shadow(-2px 0 rgba(255,59,92,.8)) drop-shadow(2px 0 rgba(0,210,235,.5)); }
  }

  .project-card .project-image { transition: transform .6s cubic-bezier(.16,1,.3,1); }
  .project-card:hover .project-image { animation: rgb-split .45s steps(5,end); transform: scale(1.025); }
  .text-link:hover { color: ${C.bone} !important; }
  .line-link:hover .line-arrow { transform: translate(3px, -3px); }
  .line-arrow { transition: transform .2s ease; }

  @media (max-width: 767px) {
    .work-grid { grid-template-columns: 1fr !important; }
    .work-grid > * { grid-column: auto !important; min-height: 330px !important; }
    .detail-grid { grid-template-columns: 1fr !important; }
    .timeline-label { display: none; }
    .page-header { padding-left: 1.5rem !important; padding-right: 1.5rem !important; }
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
    .project-card:hover .project-image { animation: none; transform: none; }
  }
`;

type PageKind = "home" | "professional" | "university";

function getPage(): PageKind {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path === "/professional-work") return "professional";
  if (path === "/university-work") return "university";
  return "home";
}

function useSEO(page: PageKind) {
  useEffect(() => {
    const pageMeta = {
      home: {
        title: "Parag Shewale — Video Editing, Motion Graphics & CG Generalist",
        description:
          "Portfolio of Parag Shewale, a video editor, motion graphics artist and CG generalist. Falmouth University Post Production and VFX graduate 2026.",
      },
      professional: {
        title: "Professional Work — Parag Shewale",
        description:
          "Professional video editing, motion graphics, short film and internship work by Parag Shewale.",
      },
      university: {
        title: "Falmouth University Work — Parag Shewale",
        description:
          "University projects by Parag Shewale from the Falmouth University Post Production and VFX programme.",
      },
    }[page];

    document.title = pageMeta.title;
    document.documentElement.lang = "en";

    const setMeta = (attrs: Record<string, string>) => {
      const key = attrs.property ? "property" : "name";
      const value = attrs.property ?? attrs.name;
      let element = document.querySelector<HTMLMetaElement>(`meta[${key}="${value}"]`);
      if (!element) {
        element = document.createElement("meta");
        document.head.appendChild(element);
      }
      Object.entries(attrs).forEach(([name, content]) => element?.setAttribute(name, content));
    };

    const canonical = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;

    [
      { name: "description", content: pageMeta.description },
      {
        name: "keywords",
        content:
          "Parag Shewale, video editor, motion graphics, CG generalist, short film editor, content editing, post production, VFX, Falmouth University",
      },
      { name: "author", content: "Parag Shewale" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-video-preview:-1" },
      { name: "theme-color", content: C.void_ },
      { property: "og:type", content: "website" },
      { property: "og:title", content: pageMeta.title },
      { property: "og:description", content: pageMeta.description },
      { property: "og:url", content: canonical },
      { property: "og:site_name", content: "Parag Shewale Portfolio" },
      { property: "og:image", content: "https://img.youtube.com/vi/YLi9uxVK8XQ/maxresdefault.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: pageMeta.title },
      { name: "twitter:description", content: pageMeta.description },
    ].forEach(setMeta);

    const schema = {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${window.location.origin}/#parag-shewale`,
      name: "Parag Shewale",
      jobTitle: "Video Editor, Motion Graphics Artist and CG Generalist",
      description: pageMeta.description,
      url: window.location.origin,
      email: `mailto:${EMAIL}`,
      sameAs: [LINKEDIN],
      knowsAbout: [
        "Video Editing",
        "Motion Graphics",
        "Computer Graphics",
        "Short Film",
        "Content Creation",
        "Post Production",
        "Visual Effects",
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Falmouth University",
        url: "https://www.falmouth.ac.uk",
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: "Post Production and VFX",
        recognizedBy: { "@type": "CollegeOrUniversity", name: "Falmouth University" },
        temporalCoverage: "2026",
      },
      workExample: {
        "@type": "VideoObject",
        name: "Move On",
        url: MOVE_ON,
        thumbnailUrl: "https://img.youtube.com/vi/YLi9uxVK8XQ/maxresdefault.jpg",
      },
    };

    let script = document.querySelector<HTMLScriptElement>('script[data-seo="parag-shewale"]');
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.seo = "parag-shewale";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
  }, [page]);
}

function GrainOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[60]" style={{ opacity: 0.03 }} aria-hidden="true">
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </div>
  );
}

function timecodeFromProgress(progress: number) {
  const total = progress * 8 * 60;
  const values = [
    Math.floor(total / 3600),
    Math.floor((total % 3600) / 60),
    Math.floor(total % 60),
    Math.floor((total % 1) * 24),
  ];
  return values.map((value) => String(value).padStart(2, "0")).join(":");
}

function TimelineNav({
  scrollProgress,
  activeSection,
  onNavigate,
  prefersReduced,
}: {
  scrollProgress: number;
  activeSection: string;
  onNavigate: (id: string) => void;
  prefersReduced: boolean;
}) {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 select-none"
      style={{ backgroundColor: C.panel, borderBottom: "1px solid rgba(99,99,109,.15)" }}
      aria-label="Portfolio navigation"
    >
      <div className="relative flex overflow-hidden" style={{ height: 44 }}>
        <div className="absolute top-0 inset-x-0 flex pointer-events-none h-[7px]" aria-hidden="true">
          {Array.from({ length: 48 }).map((_, index) => (
            <div
              key={index}
              style={{
                flex: 1,
                borderRight: "1px solid rgba(99,99,109,.12)",
                height: index % 4 === 0 ? "100%" : "45%",
              }}
            />
          ))}
        </div>
        {NAV_SECTIONS.map((section, index) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onNavigate(section.id)}
              className="relative flex-1 flex items-end pb-2 px-3 overflow-hidden border-r"
              style={{ backgroundColor: section.bg, borderColor: "rgba(99,99,109,.18)" }}
              aria-current={isActive ? "location" : undefined}
            >
              <span
                className="timeline-label relative z-10"
                style={{
                  fontFamily: MONO,
                  fontSize: 9,
                  letterSpacing: ".18em",
                  color: isActive ? C.signal : C.static_,
                }}
              >
                {section.label}
              </span>
              <span
                className="md:hidden relative z-10"
                style={{ fontFamily: MONO, fontSize: 9, color: isActive ? C.signal : C.static_ }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          );
        })}
        <div
          className="absolute top-0 bottom-0 z-20 pointer-events-none"
          style={{
            left: `${scrollProgress * 100}%`,
            transition: prefersReduced ? "none" : "left .06s linear",
          }}
          aria-hidden="true"
        >
          <div
            style={{
              position: "absolute",
              borderLeft: "5px solid transparent",
              borderRight: "5px solid transparent",
              borderTop: `8px solid ${C.signal}`,
              left: -5,
            }}
          />
          <div style={{ position: "absolute", insetBlock: 0, left: -0.5, width: 1, background: C.signal }} />
        </div>
      </div>
      <div className="flex items-center justify-between px-4 h-6" aria-hidden="true">
        <span style={{ fontFamily: MONO, fontSize: 9, color: C.practical, letterSpacing: ".15em" }}>
          {timecodeFromProgress(scrollProgress)}
        </span>
        <span style={{ fontFamily: MONO, fontSize: 9, color: C.static_, letterSpacing: ".15em" }}>
          PARAG.SHEWALE
        </span>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <div className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1800&h=1000&fit=crop&auto=format)",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
        role="img"
        aria-label="Dark cinematic editing environment"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,10,13,.65), rgba(10,10,13,.28) 35%, rgba(10,10,13,.88) 76%, #0A0A0D)",
          }}
        />
      </div>
      <div className="relative z-10 px-6 md:px-14 pb-16 md:pb-20 pt-40">
        <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-5">
          <span style={{ fontFamily: MONO, fontSize: 10, color: C.signal, letterSpacing: ".2em" }}>
            ● PORTFOLIO 2026
          </span>
          <span style={{ fontFamily: MONO, fontSize: 10, color: C.static_, letterSpacing: ".14em" }}>
            VIDEO EDITING · MOTION GRAPHICS · CG
          </span>
        </div>
        <h1
          className="uppercase tracking-tighter"
          style={{
            fontFamily: DISPLAY,
            fontWeight: 700,
            fontSize: "clamp(68px, 13vw, 168px)",
            color: C.bone,
            lineHeight: 0.84,
            margin: 0,
          }}
        >
          <span className="block">Parag</span>
          <span className="block mt-[.08em]">Shewale</span>
        </h1>
        <div className="flex items-center gap-5 mt-6 mb-5">
          <div className="h-px w-12 md:w-20" style={{ background: C.practical }} />
          <p
            style={{
              fontFamily: DISPLAY,
              fontSize: "clamp(18px, 2.8vw, 36px)",
              color: C.practical,
              letterSpacing: ".1em",
              margin: 0,
            }}
          >
            VIDEO EDITOR &amp; CG GENERALIST
          </p>
        </div>
        <p className="max-w-lg leading-relaxed" style={{ fontFamily: BODY, fontSize: 16, color: C.static_ }}>
          Video editing, motion graphics and CG generalist. Based online, working globally.
        </p>
      </div>
    </div>
  );
}

type WorkCardProps = {
  href: string;
  title: string;
  eyebrow: string;
  description: string;
  image?: string;
  external?: boolean;
  accent?: boolean;
};

function WorkCard({ href, title, eyebrow, description, image, external, accent }: WorkCardProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="project-card group relative overflow-hidden min-h-[430px]"
      style={{
        background: accent
          ? "linear-gradient(145deg, rgba(227,163,78,.16), #17171C 60%)"
          : "linear-gradient(145deg, #1d1d24, #111115)",
      }}
    >
      {image && (
        <img src={image} alt="" className="project-image absolute inset-0 w-full h-full object-cover" />
      )}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(10,10,13,.98), rgba(10,10,13,.35) 70%, transparent)" }}
      />
      <ArrowUpRight
        className="line-arrow absolute right-5 top-5 opacity-70 group-hover:opacity-100"
        size={18}
        style={{ color: C.signal }}
        aria-hidden="true"
      />
      <div className="absolute bottom-0 inset-x-0 p-6">
        <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: ".18em", color: C.practical }}>
          {eyebrow}
        </span>
        <h3
          className="uppercase mt-2 mb-3"
          style={{ fontFamily: DISPLAY, fontSize: "clamp(28px, 3vw, 42px)", lineHeight: 1, color: C.bone }}
        >
          {title}
        </h3>
        <p className="max-w-md leading-relaxed" style={{ fontFamily: BODY, fontSize: 13, color: C.static_ }}>
          {description}
        </p>
      </div>
    </a>
  );
}

function WorkSection() {
  return (
    <section className="px-6 md:px-14" aria-labelledby="work-heading">
      <SectionKicker timecode="00:00:14:22" label="SELECTED WORK" />
      <h2
        id="work-heading"
        className="uppercase tracking-tight mb-10"
        style={{ fontFamily: DISPLAY, fontSize: "clamp(48px, 7vw, 92px)", lineHeight: 0.95, color: C.bone }}
      >
        Three ways into
        <br />
        <span style={{ color: C.signal }}>the work.</span>
      </h2>
      <div className="work-grid grid grid-cols-3 gap-[10px]">
        <WorkCard
          href="/professional-work"
          title="Professional Work"
          eyebrow="CLIENTS · INTERNSHIPS · SHORT FILM"
          description="A dedicated archive for professional projects, placements and completed work."
          image="https://img.youtube.com/vi/YLi9uxVK8XQ/maxresdefault.jpg"
        />
        <WorkCard
          href={YOUTUBE}
          title="Content Archive"
          eyebrow="PAST CONTENT · YOUTUBE"
          description="An archive of previously created edits and channel content."
          image="https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=1000&h=1200&fit=crop&auto=format"
          external
        />
        <WorkCard
          href="/university-work"
          title="University Work"
          eyebrow="FALMOUTH · POST PRODUCTION & VFX"
          description="Course projects, experiments and work produced at Falmouth University."
          accent
        />
      </div>
    </section>
  );
}

function SectionKicker({ timecode, label }: { timecode: string; label: string }) {
  return (
    <div className="flex items-center gap-4 mb-10" aria-hidden="true">
      <span style={{ fontFamily: MONO, fontSize: 10, color: C.practical, letterSpacing: ".14em" }}>
        {timecode}
      </span>
      <div className="w-5 h-px" style={{ background: C.static_ }} />
      <span style={{ fontFamily: MONO, fontSize: 10, color: C.static_, letterSpacing: ".2em" }}>
        {label}
      </span>
    </div>
  );
}

function AboutSection() {
  return (
    <section className="px-6 md:px-14" aria-labelledby="about-heading">
      <SectionKicker timecode="00:02:26:08" label="PROFILE" />
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] md:gap-16">
        <img src={portraitUrl} alt="Parag Shewale" width={1085} height={1085}
          loading="lazy" decoding="async" className="aspect-square w-full max-w-md object-cover" />
        <div>
          <h2 id="about-heading" className="uppercase tracking-tight"
            style={{ fontFamily: DISPLAY, fontSize: "clamp(44px, 7vw, 100px)", lineHeight: 1, color: C.bone }}>
            Edit. Design. <span style={{ color: C.practical }}>Build.</span>
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed" style={{ color: C.bone }}>
            I’m Parag Shewale, a Falmouth University graduate working across video editing,
            motion graphics and CG for short films, professional projects and online content.
          </p>
          <ul className="my-6 divide-y divide-white/15 border-y border-white/15">
            {[
              { title: "Post Production and VFX degree", href: degreeUrl, Icon: GraduationCap },
              { title: "Student Mentor Award", href: mentorAwardUrl, Icon: Award },
            ].map(({ title, href, Icon }) => (
              <li key={href}>
                <a href={href} className="group flex items-center gap-3 py-4 hover:underline">
                  <Icon size={20} aria-hidden="true" style={{ color: C.practical }} />
                  <span className="flex-1">{title}</span>
                  <span className="text-xs" style={{ fontFamily: MONO }}>PDF</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <a href="/university-work" className="line-link inline-flex items-center gap-3"
            style={{ fontFamily: MONO, fontSize: 10, letterSpacing: ".16em", color: C.practical }}>
            VIEW UNIVERSITY WORK <ArrowRight size={14} className="line-arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}

function ToolsBar() {
  return (
    <aside
      className="mx-6 md:mx-14 my-20 py-5 px-1 flex items-center flex-wrap gap-x-3 gap-y-2"
      style={{ borderBlock: "1px solid rgba(99,99,109,.18)" }}
      aria-label="Software tools"
    >
      <span style={{ fontFamily: MONO, fontSize: 9, color: C.static_, letterSpacing: ".2em", marginRight: 8 }}>
        TOOLS:
      </span>
      {TOOLS.map((tool, index) => (
        <span key={tool} className="flex items-center gap-3">
          <span style={{ fontFamily: BODY, fontSize: 14, color: C.bone }}>{tool}</span>
          {index < TOOLS.length - 1 && <span style={{ color: C.practical }}>·</span>}
        </span>
      ))}
    </aside>
  );
}

function ContactSection() {
  return (
    <section className="px-6 md:px-14" aria-labelledby="contact-heading">
      <SectionKicker timecode="00:07:58:12" label="CONTACT" />
      <h2
        id="contact-heading"
        className="uppercase tracking-tighter"
        style={{ fontFamily: DISPLAY, fontSize: "clamp(58px, 11vw, 148px)", lineHeight: 0.9, color: C.bone }}
      >
        Let&apos;s make
        <br />
        <span style={{ color: C.signal }}>something.</span>
      </h2>
      <div className="flex flex-wrap gap-4 mt-10 mb-20">
        <a
          href={`mailto:${EMAIL}`}
          className="inline-flex items-center gap-3 px-6 py-3"
          style={{ background: C.signal, color: C.bone }}
        >
          <Mail size={14} />
          <span style={{ fontFamily: MONO, fontSize: 10, letterSpacing: ".16em" }}>{EMAIL}</span>
        </a>
        <a
          href={LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link inline-flex items-center gap-3 px-6 py-3"
          style={{ border: "1px solid rgba(99,99,109,.4)", color: C.static_ }}
        >
          <Linkedin size={14} />
          <span style={{ fontFamily: MONO, fontSize: 10, letterSpacing: ".16em" }}>LINKEDIN</span>
        </a>
      </div>
      <Footer />
    </section>
  );
}

function Footer() {
  return (
    <footer
      className="flex flex-col sm:flex-row justify-between gap-3 py-5"
      style={{ borderTop: "1px solid rgba(99,99,109,.15)", fontFamily: MONO, fontSize: 9, color: C.static_ }}
    >
      <span>PARAG SHEWALE · PORTFOLIO 2026</span>
      <span>VIDEO EDITING · MOTION GRAPHICS · CG GENERALIST</span>
    </footer>
  );
}

function HomePage({ prefersReduced }: { prefersReduced: boolean }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      const documentElement = document.documentElement;
      const scrollable = documentElement.scrollHeight - documentElement.clientHeight;
      setScrollProgress(scrollable > 0 ? documentElement.scrollTop / scrollable : 0);
      for (const section of NAV_SECTIONS) {
        const element = sectionRefs.current[section.id];
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5) {
          setActiveSection(section.id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      sectionRefs.current[id]?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    },
    [prefersReduced],
  );

  const setRef = (id: string) => (element: HTMLElement | null) => {
    sectionRefs.current[id] = element;
  };

  return (
    <>
      <TimelineNav
        scrollProgress={scrollProgress}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        prefersReduced={prefersReduced}
      />
      <div className="h-[68px]" aria-hidden="true" />
      <main>
        <section id="hero" ref={setRef("hero")}>
          <HeroSection />
        </section>
        <section
          id="work"
          ref={setRef("work")}
          className="py-24"
          style={{ borderTop: "1px solid rgba(99,99,109,.15)" }}
        >
          <WorkSection />
        </section>
        <section
          id="about"
          ref={setRef("about")}
          className="py-24"
          style={{ borderTop: "1px solid rgba(99,99,109,.15)" }}
        >
          <AboutSection />
        </section>
        <ToolsBar />
        <section
          id="contact"
          ref={setRef("contact")}
          className="pt-20 pb-8"
          style={{ borderTop: "1px solid rgba(99,99,109,.15)" }}
        >
          <ContactSection />
        </section>
      </main>
    </>
  );
}

function PageHeader({ index, title }: { index: string; title: string }) {
  return (
    <header
      className="page-header sticky top-0 z-50 h-[68px] px-6 md:px-14 flex items-center justify-between"
      style={{ background: "rgba(10,10,13,.94)", borderBottom: "1px solid rgba(99,99,109,.2)", backdropFilter: "blur(12px)" }}
    >
      <a
        href="/"
        className="text-link inline-flex items-center gap-3"
        style={{ fontFamily: MONO, fontSize: 9, letterSpacing: ".18em", color: C.static_ }}
      >
        <ArrowLeft size={13} /> BACK TO PORTFOLIO
      </a>
      <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: ".16em", color: C.practical }}>
        {index} · {title}
      </span>
    </header>
  );
}

function PlaceholderCard({
  number,
  title,
  copy,
}: {
  number: string;
  title: string;
  copy: string;
}) {
  return (
    <article
      className="min-h-[280px] p-6 flex flex-col justify-between"
      style={{ background: "linear-gradient(145deg, #1b1b21, #111115)", border: "1px solid rgba(99,99,109,.16)" }}
    >
      <span style={{ fontFamily: MONO, fontSize: 9, color: C.practical, letterSpacing: ".18em" }}>{number}</span>
      <div>
        <h2 className="uppercase mb-3" style={{ fontFamily: DISPLAY, fontSize: 32, lineHeight: 1, color: C.bone }}>
          {title}
        </h2>
        <p style={{ fontFamily: BODY, fontSize: 13, lineHeight: 1.7, color: C.static_ }}>{copy}</p>
      </div>
    </article>
  );
}

function ProfessionalPage() {
  return (
    <>
      <PageHeader index="01" title="PROFESSIONAL WORK" />
      <main>
        <section className="px-6 md:px-14 pt-20 pb-16">
          <SectionKicker timecode="00:01:08:04" label="PROFESSIONAL ARCHIVE" />
          <h1
            className="uppercase tracking-tighter max-w-5xl"
            style={{ fontFamily: DISPLAY, fontSize: "clamp(64px, 12vw, 156px)", lineHeight: 0.85, color: C.bone }}
          >
            Work in
            <br />
            <span style={{ color: C.signal }}>the field.</span>
          </h1>
          <p className="max-w-xl mt-8 leading-relaxed" style={{ fontFamily: BODY, fontSize: 16, color: C.static_ }}>
            Professional projects, internships and selected short film work. More project links, photographs
            and credits will be added here.
          </p>
        </section>
        <section className="px-6 md:px-14 pb-24">
          <a
            href={MOVE_ON}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card group detail-grid grid grid-cols-[1.3fr_.7fr] min-h-[430px]"
            style={{ background: C.panel }}
          >
            <div className="relative overflow-hidden min-h-[300px]">
              <img
                src="https://img.youtube.com/vi/YLi9uxVK8XQ/maxresdefault.jpg"
                alt="Move On short film thumbnail"
                className="project-image absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(10,10,13,.18)" }}>
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(255,59,92,.92)" }}
                >
                  <Play size={19} fill={C.bone} style={{ color: C.bone, marginLeft: 3 }} />
                </div>
              </div>
            </div>
            <div className="p-7 md:p-10 flex flex-col justify-between">
              <span style={{ fontFamily: MONO, fontSize: 9, color: C.practical, letterSpacing: ".18em" }}>
                SHORT FILM · WATCH ON YOUTUBE
              </span>
              <div>
                <h2 className="uppercase" style={{ fontFamily: DISPLAY, fontSize: 64, lineHeight: 1, color: C.bone }}>
                  Move On
                </h2>
                <p className="mt-4 leading-relaxed" style={{ fontFamily: BODY, fontSize: 14, color: C.static_ }}>
                  Selected short film work. Open the film on YouTube to watch.
                </p>
              </div>
              <span className="flex items-center gap-2" style={{ fontFamily: MONO, fontSize: 9, color: C.signal }}>
                VIEW FILM <ArrowUpRight size={13} />
              </span>
            </div>
          </a>
          <div className="grid md:grid-cols-2 gap-[10px] mt-[10px]">
            <PlaceholderCard
              number="02"
              title="Professional Projects"
              copy="Reserved for project photography, links, roles and production credits."
            />
            <PlaceholderCard
              number="03"
              title="Internships"
              copy="Reserved for internship experience, organisations, responsibilities and outcomes."
            />
          </div>
        </section>
        <div className="px-6 md:px-14 pb-8">
          <Footer />
        </div>
      </main>
    </>
  );
}

function UniversityPage() {
  return (
    <>
      <PageHeader index="02" title="FALMOUTH UNIVERSITY" />
      <main>
        <section className="px-6 md:px-14 pt-20 pb-16">
          <SectionKicker timecode="00:03:12:18" label="UNIVERSITY ARCHIVE" />
          <h1
            className="uppercase tracking-tighter max-w-6xl"
            style={{ fontFamily: DISPLAY, fontSize: "clamp(58px, 11vw, 148px)", lineHeight: 0.86, color: C.bone }}
          >
            Falmouth
            <br />
            <span style={{ color: C.practical }}>University.</span>
          </h1>
          <p className="max-w-xl mt-8 leading-relaxed" style={{ fontFamily: BODY, fontSize: 16, color: C.static_ }}>
            Post Production and VFX graduate 2026. This page is ready for course projects, breakdowns,
            photographs and final films as they are uploaded.
          </p>
        </section>
        <section className="px-6 md:px-14 pb-24 grid md:grid-cols-3 gap-[10px]">
          <PlaceholderCard number="01" title="Post Production" copy="Editing, finishing and post-production work." />
          <PlaceholderCard number="02" title="VFX & CG" copy="Compositing, visual effects and CG project work." />
          <PlaceholderCard number="03" title="Final Projects" copy="Major university projects and completed films." />
        </section>
        <div className="px-6 md:px-14 pb-8">
          <Footer />
        </div>
      </main>
    </>
  );
}

export default function App() {
  const page = getPage();
  const [prefersReduced, setPrefersReduced] = useState(false);
  useSEO(page);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mediaQuery.matches);
    const onChange = (event: MediaQueryListEvent) => setPrefersReduced(event.matches);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: BODY }}>
      <style>{GLOBAL_CSS}</style>
      {!prefersReduced && <GrainOverlay />}
      {page === "professional" && <ProfessionalPage />}
      {page === "university" && <UniversityPage />}
      {page === "home" && <HomePage prefersReduced={prefersReduced} />}
    </div>
  );
}
